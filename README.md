# DOCENTIA

**Cuaderno digital del docente**

Organiza. Evalúa. Enseña.

DOCENTIA es un cuaderno digital gratuito para docentes de cualquier etapa y materia. Permite gestionar grupos y alumnado, calcular medias ponderadas, trabajar con rúbricas, registrar asistencia, organizar el plano del aula y consultar estadísticas.

## Funcionalidades

- Gestión de grupos y alumnado.
- Calificaciones con pesos, notas máximas y medias ponderadas.
- Rúbricas configurables con criterios, niveles y ponderaciones.
- Registro de asistencia: presente, falta, retraso y justificada.
- Plano de clase con distribución de pupitres.
- Estadísticas de grupo, evolución por evaluación y distribución de resultados.
- Tres evaluaciones configurables.
- Exportación de notas y asistencia a CSV.
- Copia de seguridad y restauración en JSON.
- Aplicación instalable (PWA) y funcionamiento sin conexión.

## Datos y privacidad

Los datos se guardan localmente en el navegador del dispositivo mediante `localStorage`. No existe sincronización automática entre dispositivos ni almacenamiento centralizado. Para trasladar los datos a otro dispositivo o navegador, utiliza **Grupo → Ajustes → Exportar y copia de seguridad** y restaura allí el archivo JSON.

## Publicar en Cloudflare Pages

1. Conecta este repositorio en **Cloudflare → Workers y Pages → Crear → Pages → Conectar con Git**.
2. Selecciona el repositorio y configura el framework como **Ninguno**.
3. Deja vacío el comando de compilación y establece el directorio de salida en la raíz (`/`).
4. Guarda e implementa. Los siguientes cambios en la rama conectada se publicarán automáticamente.

## Instalar en tablet o móvil

- **iPad / iPhone:** abre la web en Safari, pulsa Compartir y selecciona Añadir a pantalla de inicio.
- **Android:** abre la web en Chrome y selecciona Instalar aplicación desde el menú.

## Identidad

DOCENTIA · Cuaderno digital del docente  
Organiza. Evalúa. Enseña.

Un proyecto de Alba Prieto.
