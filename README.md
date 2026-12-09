# DOCENTIA

**Cuaderno digital del docente**

Organiza. Evalúa. Enseña.

DOCENTIA es un cuaderno digital gratuito para docentes de cualquier etapa y materia. Permite gestionar grupos y alumnado, calcular medias ponderadas, trabajar con rúbricas, registrar asistencia, organizar el plano del aula y consultar estadísticas.

## Funcionalidades

- Gestión de grupos y alumnado.
- Calificaciones con pesos, notas máximas y medias ponderadas.
- Rúbricas configurables con criterios, niveles y ponderaciones.
- Registro de asistencia: presente, falta, retraso y justificada.
- Seguimiento del aula: positivos y negativos personalizables, con historial por alumno, independiente de las calificaciones.
- Plano de clase con distribución de pupitres.
- Estadísticas de grupo, evolución por evaluación y distribución de resultados.
- Tres evaluaciones configurables.
- Exportación de notas y asistencia a CSV.
- Copia de seguridad y restauración en JSON.
- Aplicación instalable (PWA) y funcionamiento sin conexión.
- Cuentas docentes y sincronización entre dispositivos (en desarrollo).

## Datos y privacidad

Sin iniciar sesión, los datos se guardan localmente en el navegador del dispositivo mediante `localStorage`. La clave local `cuaderno-profesor.v1` se conserva para mantener la compatibilidad con los datos ya existentes.

La funcionalidad de cuentas y sincronización se está desarrollando sobre el Worker `docentia` y la base D1 `docentia`. Todavía no debe considerarse disponible para uso real hasta completar las pruebas de seguridad, aislamiento de cuentas, sincronización y recuperación.

Para trasladar datos manualmente entre dispositivos, utiliza **Grupo → Ajustes → Exportar y copia de seguridad** y restaura el archivo JSON en el otro dispositivo.

## Publicación

El proyecto se sirve desde Cloudflare Workers mediante el Worker `docentia`. La configuración de infraestructura está declarada en `wrangler.jsonc`:

- `src/worker.js`: punto de entrada que atiende la API y sirve los activos estáticos.
- `functions/api/`: endpoints de autenticación y datos.
- `migrations/`: esquema de base de datos D1.
- `.assetsignore`: limita los archivos publicados a los recursos públicos de la aplicación.

Los despliegues deben realizarse desde la integración Git configurada en Cloudflare Workers. La rama de desarrollo `feature/cuentas-y-sincronizacion` no debe sustituir a la rama de producción `main` hasta que se apruebe la puesta en marcha.

## Instalar en tablet o móvil

- **iPad / iPhone:** abre la web en Safari, pulsa Compartir y selecciona Añadir a pantalla de inicio.
- **Android:** abre la web en Chrome y selecciona Instalar aplicación desde el menú.

## Identidad

DOCENTIA · Cuaderno digital del docente  
Organiza. Evalúa. Enseña.

Un proyecto de Alba Prieto.
