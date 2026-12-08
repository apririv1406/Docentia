# Configuración de cuentas y sincronización (en desarrollo)

Esta rama añade los primeros endpoints de cuenta y persistencia remota. No se debe integrar en `main` ni considerar lista para producción hasta completar la interfaz, las pruebas y la configuración de Cloudflare.

## Recursos Cloudflare

- Proyecto: DOCENTIA en Cloudflare Pages.
- Base de datos D1 existente: `docentia`.
- Binding que debe configurarse en Pages: `DOCENTIA_DB` (tipo D1, base de datos `docentia`).

En el proyecto Pages: **Settings → Functions → D1 database bindings → Add binding**. Introducir `DOCENTIA_DB` como variable y seleccionar la base `docentia`. Guardar y desplegar una vez terminada la configuración.

## Aplicar el esquema

En Cloudflare Dashboard, abrir **Storage & databases → D1 → docentia → Console** y ejecutar el contenido completo de:

`migrations/0001_multiusuario.sql`

El script utiliza `CREATE TABLE IF NOT EXISTS`, por lo que puede volver a ejecutarse sin recrear las tablas existentes.

Tablas creadas:
- `users`: cuentas y hash de contraseña.
- `sessions`: sesiones con hash del token.
- `user_data`: documento JSON independiente por docente y número de revisión.
- `email_verification_tokens` y `password_reset_tokens`: estructura reservada para flujos futuros de verificación y recuperación.

## Endpoints disponibles en esta rama

- `GET /api/auth`: consulta la sesión actual.
- `POST /api/auth` con `{"action":"register","email":"...","password":"..."}`: crea cuenta e inicia sesión.
- `POST /api/auth` con `{"action":"login","email":"...","password":"..."}`: inicia sesión.
- `POST /api/auth` con `{"action":"logout"}`: cierra sesión.
- `GET /api/data`: devuelve los datos del docente autenticado y su revisión.
- `PUT /api/data`: guarda `{"revision":1,"data":{"groups":[]}}`. La revisión debe coincidir con la actual; si otro dispositivo ha guardado antes, responde `409 REVISION_CONFLICT` y devuelve la versión actual para evitar sobrescrituras silenciosas.

Las contraseñas se derivan con PBKDF2-SHA-256 y salt aleatorio. El navegador recibe una cookie de sesión `HttpOnly; Secure; SameSite=Lax`; el token sin procesar no se guarda en D1.

## Limitaciones pendientes antes de producción

- La interfaz inicial de cuenta y sincronización ya está conectada a estos endpoints, pero necesita pruebas reales en Pages con D1.
- No se ha configurado ni probado el binding D1 en Pages.
- No hay verificación de correo ni recuperación de contraseña: requieren configurar un proveedor de envío de correo.
- Debe añadirse protección contra intentos automatizados (por ejemplo, Cloudflare Rate Limiting) y probar límites, expiración y revocación de sesiones.
- Falta probar la sincronización entre dispositivos y el comportamiento offline en navegadores y tablets reales.
- La migración de los datos locales existentes debe pedir confirmación y conservar intacta la clave `cuaderno-profesor.v1`.

**No desplegar esta rama a producción todavía.**
