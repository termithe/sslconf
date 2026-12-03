const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync("lib/rate-limit.ts", "utf8");
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;

function load(env) {
  const calls = [];
  const exports = {};
  vm.runInNewContext(code, {
    exports, require, process: { env }, AbortController, setTimeout, clearTimeout, console,
    fetch: async (url, options) => {
      calls.push({ url, authorization: options.headers.authorization });
      return { ok: true, json: async () => [{ result: 1 }, { result: 1 }, { result: 60 }] };
    }
  });
  return { api: exports, calls };
}

(async () => {
  const headers = new Headers({ "cf-connecting-ip": "192.0.2.1", "x-vercel-forwarded-for": "198.51.100.2" });
  const marketplace = load({ VERCEL: "1", KV_REST_API_URL: "https://example.test", KV_REST_API_TOKEN: "marketplace" });
  assert.equal(marketplace.api.clientIpFromRequest({ headers }), "198.51.100.2");
  assert.equal((await marketplace.api.assertRateLimit("client", "csr")).source, "redis");
  assert.equal(marketplace.calls[0].authorization, "Bearer marketplace");
  const custom = load({ RATE_LIMIT_REDIS_REST_URL: "https://custom.test", RATE_LIMIT_REDIS_REST_TOKEN: "custom", KV_REST_API_URL: "https://example.test", KV_REST_API_TOKEN: "marketplace" });
  assert.equal((await custom.api.assertRateLimit("client", "csr")).source, "redis");
  assert.equal(custom.calls[0].url, "https://custom.test/pipeline");
  const incomplete = load({ RATE_LIMIT_REDIS_REST_URL: "https://custom.test", KV_REST_API_URL: "https://example.test", KV_REST_API_TOKEN: "marketplace" });
  assert.equal((await incomplete.api.assertRateLimit("client", "csr")).source, "memory");
  assert.equal(incomplete.calls.length, 0);
  console.log("Rate limit configuration checks passed");
})().catch((error) => { console.error(error); process.exitCode = 1; });
