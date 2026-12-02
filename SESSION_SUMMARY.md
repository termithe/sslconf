# Estado de SSLConf

Actualizado: 2026-11-30. Este resumen orienta; verifica el estado actual antes de actuar.

## Proyecto
- Suite publica de diagnostico SSL/TLS: `https://www.sslconf.com`.
- Next.js App Router, React, TypeScript y Tailwind; npm. Docker es opcional en local.
- Repositorio `termithe/sslconf`; un push a `main` inicia produccion en Vercel. No publicar sin permiso.
- Ingles sin prefijo y castellano en `/es`. La nota TLS es propia y no equivale necesariamente a SSL Labs.
- Consultar `AGENTS.md` para mapa, comandos, seguridad y restricciones; `README.md` para operacion.

## Estado reciente
- SEO tecnico: canonical, idiomas, sitemap, robots, JSON-LD y prueba `scripts/check-seo.mjs`; resultados con `host` son noindex.
- Ajustes SEO publicados: `/scan` (72b0191), `/csr/generate` (012a0e2), `/decode` (cb19307) y `/csr` (44b1899). El contenido explicativo ingles esta debajo del formulario.
- Search Console exportado el 2026-11-16: 410 impresiones y 5 clics del 20 de octubre al 14 de noviembre; muestra limitada. Cobertura: 25 paginas indexadas y 3 no indexadas el 13 de noviembre.
- Detalle exportado el 2026-11-26: las tres exclusiones eran variantes HTTP o sin www que redirigen a `https://www.sslconf.com/`; no se identifico necesidad de correccion.
- Son cifras historicas: solicitar nuevas exportaciones antes de evaluar resultados o atribuir efectos a cambios posteriores.

## Decisiones y seguridad
- Responder en castellano; recomendar modelo y razonamiento antes de cada tarea y respetar la confirmacion solicitada.
- Actualizar README en cambios importantes. Conservar cambios ajenos; no publicar, modificar produccion ni exponer secretos sin autorizacion.
- No asumir que todas las herramientas procesan localmente: el generador CSR usa Web Crypto en el navegador; los decodificadores CSR y de certificados usan la API. Verificar el codigo antes de afirmar propiedades de privacidad.
- No incluir conversaciones ajenas sobre firewalls/Wazuh en el contexto de SSLConf.

## Verificacion y pendientes
- En los ultimos cambios SEO se ejecutaron typecheck, lint, build y comprobacion SEO local; se comprobaron los despliegues. No se repitieron pruebas interactivas de todas las herramientas.
- El 2026-12-02 respondieron HTTP 200 en produccion health, decodificacion de CSR de prueba con firma valida, decodificacion de un certificado publico y analisis TLS de www.sslconf.com. No se probo interactivamente el generador CSR por falta de navegador automatizado.
- `package.json` no define `npm test`; la comprobacion SEO no cubre el motor TLS.
- Esperar datos suficientes y comparar periodos equivalentes en Search Console. Verificar disponibilidad, indexacion y metricas actuales antes de sacar conclusiones.
- Esta revision documental no modifica produccion ni verifica su estado en tiempo real.
