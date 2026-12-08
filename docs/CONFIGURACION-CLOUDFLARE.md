# Configuración de cuentas y sincronización (en desarrollo)

Esta rama adapta DOCENTIA al Worker existente `docentia`. No integrar en `main` ni desplegar a producción hasta completar las pruebas y revisar la configuración Git de Cloudflare.

## Infraestructura existente

- Worker: `docentia` (`docentia.aprstudio.workers.dev`).
- Repositorio: `apririv1406/Docentia`.
- D1 existente: `docentia`.
- Database ID: `73387e3f-9d37-4f0a-badc-7ff899975a4d`.
- Binding D1: `DOCENTIA_DB`.
- Binding de activos estáticos: `ASSETS`.

No crear otro Worker ni otra base de datos. La configuración de `wrangler.jsonc` define el Worker, los activos y el binding D1. El punto de entrada `src/worker.js` deriva `/api/auth` y `/api/data` a los handlers y sirve el resto desde los activos estáticos.

## Activos públicos

El directorio de activos es la raíz del repositorio. `.assetsignore` permite publicar únicamente `index.html`, `manifest.webmanifest`, `sw.js`, `_headers` e `icons/`; excluye el código del servidor, migraciones y documentación del conjunto público.

## Base de datos

La migración inicial `migrations/0001_multiusuario.sql` ya se ha ejecutado manualmente en D1 desde el panel. Las tablas son:

- `users`: cuentas y hash de contraseña.
- `sessions`: sesiones con hash del token.
- `user_data`: documento JSON independiente por docente y número de revisión.
- `email_verification_tokens` y `password_reset_tokens`: tablas preparadas para flujos futuros.

El SQL utiliza `CREATE TABLE IF NOT EXISTS`, pero no volver a ejecutar ni aplicar migraciones desde Wrangler hasta comprobar el estado de la tabla de control de migraciones de D1.

## Endpoints

- `GET /api/auth`: consulta la sesión actual.
- `POST /api/auth` con `{"action":"register","email":"...","password":"..."}`: crea cuenta e inicia sesión.
- `POST /api/auth` con `{"action":"login","email":"...","password":"..."}`: inicia sesión.
- `POST /api/auth` con `{"action":"logout"}`: cierra sesión.
- `GET /api/data`: devuelve los datos del docente autenticado y su revisión.
- `PUT /api/data`: guarda el documento persistente del docente con control de revisión optimista. Si otro dispositivo ha guardado antes, responde `409 REVISION_CONFLICT` para evitar sobrescrituras silenciosas.

El documento persistente actual incluye grupos y fechas de evaluación (`groups` y `evd`). Las propiedades de navegación de la interfaz no se sincronizan porque son estado temporal, no datos del cuaderno. La clave local `cuaderno-profesor.v1` se mantiene intacta.

Las contraseñas se derivan con PBKDF2-SHA-256 y salt aleatorio. El navegador recibe una cookie `HttpOnly; Secure; SameSite=Lax`; el token sin procesar no se guarda en D1.

## Antes de producción

- Confirmar que el Worker desplegado tiene los bindings `DOCENTIA_DB` y `ASSETS` definidos por `wrangler.jsonc`.
- Comprobar la configuración de despliegue Git y que la rama de producción sigue siendo `main`. Los cambios de esta rama no deben reemplazar la versión pública.
- Probar registro, login, logout, sesiones, aislamiento entre cuentas y control de revisiones.
- Añadir limitación de intentos automatizados y revisar protección CSRF.
- No hay verificación de correo ni recuperación de contraseña: requieren configurar un proveedor de envío.
- Probar sincronización entre dispositivos, modo offline y restauración de copias JSON.
- No publicar esta rama en producción hasta completar las comprobaciones anteriores.
