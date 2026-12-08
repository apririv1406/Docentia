# DOCENTIA · Arquitectura funcional y plan de evolución

> Documento de producto. Define cómo debe organizarse DOCENTIA para convertirse en un cuaderno digital docente completo, tomando iDoceo como referencia funcional sin copiar su interfaz ni su código.

## 1. Objetivo del producto

DOCENTIA debe ser una alternativa gratuita y multiplataforma a un cuaderno digital docente como iDoceo. No debe sentirse como una colección de módulos independientes: las clases, el alumnado, el cuaderno, la evaluación, la planificación, la asistencia, los recursos y los informes deben compartir un mismo contexto y un mismo modelo de datos.

Principios:

- **Primero el trabajo docente:** la navegación debe seguir las tareas habituales, no la estructura técnica del código.
- **Configuración real:** cada docente debe poder adaptar el curso, las clases, los periodos, los tipos de nota, los cálculos, las plantillas y los informes.
- **Todo conectado:** una nota, una sesión, una falta o una observación deben estar relacionadas con su alumno, clase y periodo.
- **Local-first:** la aplicación debe seguir funcionando sin conexión. La cuenta y la sincronización son opcionales; no deben ser requisito para trabajar.
- **Datos protegidos:** no romper la clave local `cuaderno-profesor.v1`, no descartar propiedades desconocidas y no sobrescribir datos sin copia de seguridad y confirmación.
- **Interfaz propia:** tomar como referencia los flujos y capacidades de iDoceo, manteniendo la identidad visual de DOCENTIA (verde bosque, salvia y arena).

## 2. Auditoría del estado actual

La aplicación ya contiene una base útil, pero su organización interna todavía no alcanza el modelo de un cuaderno docente integrado.

### Lo que existe

- Inicio con tarjetas de grupos y algunos indicadores globales.
- Dentro de cada grupo: resumen, notas, rúbricas, asistencia, plano y ajustes.
- Módulo adicional de alumnado con ficha de seguimiento (fortalezas, aspectos a reforzar y observaciones).
- Planificador sencillo de sesiones por fecha.
- Diario con tema, desarrollo, incidencias y tareas.
- Horario semanal básico de lunes a viernes.
- Biblioteca de enlaces por grupo.
- Informes básicos de notas, aprobados, asistencia y exportación CSV.
- Notas con peso, nota máxima y evaluación; rúbricas con criterios y niveles.
- Asistencia por fecha y un plano de pupitres con filas y columnas.
- Persistencia local en `localStorage` y sincronización opcional mediante Firebase + D1.

### Problemas estructurales detectados

1. **Navegación fragmentada.** Los módulos principales están en `index.html`, mientras que `suite.js` inyecta pestañas y sustituye el renderizado mediante `MutationObserver`, un listener en fase capture y una sobrescritura de `window.render`. Esto hace que la navegación dependa de dos sistemas.
2. **Ajustes mezclados.** La pantalla de ajustes de grupo contiene fechas globales de evaluación, nombre/color del grupo, altas y bajas de alumnos, configuración de columnas, exportación/restauración y borrado. Son tareas diferentes y no hay un centro de configuración ordenado.
3. **Configuración global ambigua.** Las fechas de evaluación están en `S.evd`, fuera del grupo, aunque los ajustes se presentan dentro de cada grupo. Debe definirse explícitamente qué configuración pertenece al curso académico y cuál a cada clase.
4. **Cuaderno demasiado básico.** Hay columnas y ponderaciones, pero faltan pestañas configurables, categorías, tipos de nota reutilizables, escalas, fórmulas, cálculos por periodos y opciones de visualización.
5. **Alumnado limitado.** La ficha sólo guarda fortalezas, aspectos a reforzar y observaciones. Falta un perfil ampliable con campos configurables, etiquetas, recursos y evidencias.
6. **Planner y diario aislados.** Las sesiones se guardan por fecha y el diario como entradas por día, pero no se generan desde un calendario/horario común ni están relacionados con eventos, ciclos o festivos.
7. **Horario rígido.** Sólo contempla cinco días y sesiones simples; no hay semanas alternas, ciclos, periodos de vigencia, festivos ni cambios puntuales.
8. **Plano único y simple.** Sólo existe una distribución rectangular por grupo; no se guardan varios planos ni se ofrecen vistas alternativas, grupos aleatorios o acciones docentes desde cada alumno.
9. **Recursos reducidos a enlaces.** No se pueden asociar recursos a una sesión, alumno, columna, rúbrica o entrada del diario.
10. **Informes cerrados.** El informe actual tiene indicadores prefijados y CSV; no existe un generador con selección de alumnos/campos/columnas, orden, cabeceras, plantillas ni exportación PDF/XLSX.
11. **Plantillas inexistentes.** No hay un sistema para guardar, duplicar, exportar o importar configuraciones de clases, cuadernos, rúbricas, informes o planos.

### Modelo de datos actual

- Raíz: objeto `S` con `groups` y configuración de evaluaciones.
- Grupo: `students`, `cols`, `grades`, `att`, `rub`, `rv`, `plan`.
- Módulos añadidos de forma diferida: `profiles`, `lessons`, `journal`, `resources`, `timetable`.
- La sincronización guarda el objeto completo del usuario como JSON en D1 (`user_data.data_json`).

**Conclusión:** no es necesario tirar la aplicación ni rehacer la persistencia desde cero. Sí es necesario separar la interfaz, normalizar progresivamente el modelo y crear migraciones de datos compatibles.

## 3. Arquitectura de navegación objetivo

La navegación principal debe ser global y persistente, con acceso rápido a las áreas de trabajo. Al entrar en una clase, aparece una segunda navegación contextual.

### Navegación global

1. **Inicio** — resumen del día, próximas sesiones, avisos, accesos recientes y clases.
2. **Clases** — listado, creación, duplicación, archivo y organización de clases.
3. **Planner** — calendario diario, semanal y mensual con sesiones y eventos de todas las clases.
4. **Horario** — horario docente, ciclos, semanas alternas, aulas y festivos.
5. **Recursos** — biblioteca global y recursos organizados por clase/tema.
6. **Informes** — informes guardados, informes de clase y fichas individuales.
7. **Plantillas** — plantillas propias, duplicadas e importadas.
8. **Configuración** — curso académico, preferencias, evaluaciones, tipos de nota, escalas, categorías, exportación, copias de seguridad y cuenta.

### Navegación contextual de una clase

1. **Cuaderno** — tabla de evaluación, pestañas, columnas, filtros y cálculos.
2. **Alumnado** — lista, ficha completa, observaciones, recursos, grupos y etiquetas.
3. **Plano** — varias distribuciones y vistas del aula.
4. **Asistencia** — pasar lista, historial y resúmenes.
5. **Diario** — sesiones realizadas, anotaciones y recursos.
6. **Configuración de clase** — datos de la clase, alumnos, evaluación y opciones propias.

Los informes de una clase deben estar disponibles desde su contexto y también desde el área global de Informes. El Planner global debe abrir la sesión vinculada a la clase correspondiente.

## 4. Centro de configuración

La configuración debe dejar de ser una pantalla larga y convertirse en un área con categorías laterales o una lista de secciones.

### Configuración general
- Perfil docente y preferencias.
- Centro, curso académico y zona horaria.
- Idioma, apariencia, densidad y opciones de accesibilidad.
- Días laborables y vista inicial.
- Preferencias de privacidad, modo sin conexión y sincronización.

### Curso académico y evaluación
- Crear y archivar cursos académicos.
- Definir periodos de evaluación con nombre, fechas y ponderación.
- Configurar escalas de calificación (0–10, 0–100, letras, niveles o escala propia).
- Definir reglas de redondeo, nota mínima y criterios de aprobado.
- Configurar recuperación y cálculo final.
- Permitir excepciones por clase cuando corresponda.

### Tipos de nota y rúbricas
- Tipos de nota reutilizables: numérica, texto, niveles, concepto, casilla, escala o rúbrica.
- Escala, rango, color y comportamiento.
- Rúbricas reutilizables con criterios, niveles y ponderaciones.
- Biblioteca personal de tipos y rúbricas.

### Plantillas
- Plantilla de clase completa.
- Plantilla de cuaderno (pestañas, columnas, categorías y cálculos).
- Plantilla de rúbrica.
- Plantilla de informe.
- Plantilla de plano.
- Importar/exportar y duplicar sin incluir datos personales por defecto.

### Datos y cuenta
- Exportación completa JSON.
- Importación con vista previa y detección de conflictos.
- Copias de seguridad con fecha, restauración y descarga.
- Estado de almacenamiento local y sincronización.
- Gestión de sesión y cuenta.

## 5. Funcionalidades que deben conectarse

| Acción | Debe actualizar o alimentar |
|---|---|
| Crear una sesión en Planner | Horario, Diario de la clase y recursos de esa sesión |
| Pasar lista desde el Plano | Registro de asistencia del mismo día |
| Introducir nota desde la ficha o el Plano | Cuaderno y estadísticas |
| Añadir observación a un alumno | Ficha, diario e informes si se selecciona |
| Crear columna con rúbrica | Cuaderno, cálculo de nota y ficha del alumno |
| Cambiar periodo de evaluación | Filtros, medias, planner e informes |
| Crear plantilla de clase | Estructura reutilizable sin datos personales por defecto |
| Generar informe | Selección configurable de alumnos, datos y columnas |

## 6. Modelo de datos objetivo (evolución gradual)

No se debe aplicar una migración destructiva. Se propone evolucionar el JSON existente y añadir un campo de versión.

### Raíz de usuario
- `schemaVersion`
- `preferences`
- `academicYears[]`
- `activeAcademicYearId`
- `classes[]` (compatibilidad: conservar `groups[]` durante la transición)
- `calendar`
- `resources[]`
- `templates[]`
- `savedReports[]`

### Clase
- Identidad: `id`, `name`, `subject`, `courseLevel`, `academicYearId`, `color`, `archived`.
- Alumnado: `students[]` con perfiles extensibles.
- Cuaderno: `gradebook.tabs[]`, `categories[]`, `columns[]`, `grades`.
- Evaluación: periodos, escalas y fórmulas globales o excepciones de clase.
- Rúbricas: definiciones y resultados.
- Asistencia: sesiones/fechas y estados.
- Planos: `seatingPlans[]`.
- Diario: entradas vinculadas a sesión y fecha.
- Recursos: referencias a biblioteca global y adjuntos.
- Configuración de clase.

### Planner y calendario
- Evento/sesión con fecha, hora de inicio/fin, clase, aula, estado, objetivos, actividades y recursos.
- Reglas de repetición y ciclo.
- Excepciones, festivos y cambios de horario.
- Relaciones con entradas de diario y asistencia.

### Plantillas
- Tipo, nombre, descripción, versión y fecha.
- Configuración incluida y exclusiones explícitas.
- Importación con previsualización y validación.
- Los datos personales deben excluirse por defecto y requerir una decisión explícita para incluirlos.

### Compatibilidad y migraciones
- Mantener `cuaderno-profesor.v1` como clave local.
- Crear una función pura `migrateData(data)` con migraciones secuenciales por `schemaVersion`.
- No borrar campos desconocidos.
- Hacer copia automática antes de migrar y permitir exportar el estado anterior.
- Mantener los endpoints y el JSON de D1 compatibles mientras la transición siga activa.
- Probar ida y vuelta de exportación/importación antes de modificar el esquema de persistencia.

## 7. Plan de implementación por fases

### Fase 0 — Auditoría y seguridad de datos
- Inventariar todas las propiedades y eventos actuales.
- Definir fixtures de datos antiguos y pruebas de migración.
- Mantener PR de acceso separada.
- Verificar la sincronización local/nube antes de tocar el modelo.

### Fase 1 — Estructura y navegación
- Sustituir la navegación añadida por inyección por un único router/renderizador.
- Crear navegación global y navegación contextual.
- Separar Inicio, Clases, Planner, Horario, Recursos, Informes, Plantillas y Configuración.
- Crear un centro de ajustes real, con categorías.
- Mantener accesos equivalentes a todas las funciones existentes.

### Fase 2 — Cuaderno de notas configurable
- Pestañas de cuaderno.
- Categorías y columnas reutilizables.
- Tipos de nota y escalas.
- Fórmulas y ponderaciones por evaluación.
- Edición rápida y anotaciones por celda.
- Filtros, ordenación, ocultar/mostrar columnas y reutilización.

### Fase 3 — Alumnado y aula
- Ficha configurable del alumno.
- Campos personalizados, etiquetas y evidencias.
- Varios planos por clase y vistas.
- Grupos aleatorios y selector aleatorio.
- Asistencia integrada con plano y resúmenes por periodo.

### Fase 4 — Planner, diario y horario
- Calendario diario/semanal/mensual.
- Horarios flexibles, ciclos y festivos.
- Sesiones enlazadas a clases y diario.
- Reprogramación, duplicación y recursos por sesión.

### Fase 5 — Recursos, plantillas e informes
- Biblioteca global y recursos asociados a cualquier entidad.
- Plantillas exportables e importables.
- Generador de informes configurable.
- Exportación PDF, CSV y XLSX (según soporte técnico disponible).

### Fase 6 — Integraciones y pulido
- Importación guiada CSV/XLSX.
- Integraciones educativas priorizadas según demanda y viabilidad.
- Accesibilidad, rendimiento, tablet-first y pruebas offline.
- Pruebas completas de seguridad y sincronización.

## 8. Criterios de aceptación

La reorganización no se considerará terminada sólo porque aparezcan nuevas pestañas. Debe cumplirse:

- Un único sistema de navegación; ningún módulo debe depender de inyectar pestañas o sobrescribir funciones globales.
- Cada ajuste tiene una ubicación lógica y alcance claramente indicado (global, curso o clase).
- Una clase puede configurarse y reutilizarse como plantilla.
- El cuaderno admite pestañas, columnas y cálculos configurables.
- Planner, horario, diario, asistencia y alumnado comparten referencias.
- Las funciones existentes siguen accesibles y sus datos sobreviven a la actualización.
- Importar/restaurar muestra una vista previa y nunca reemplaza datos sin confirmación.
- Funciona sin conexión y mantiene la sincronización opcional.
- Pruebas con copias reales anonimizadas y datos de ejemplo antes de desplegar.

## 9. Referencias funcionales

La referencia de producto es la documentación pública de iDoceo, especialmente:

- Catálogo de funciones: https://www.idoceo.es/index.php/es/funciones
- Manual completo: https://www.idoceo.es/index.php/es/instrucciones/manual-completo
- Plantillas y compartir configuraciones: https://www.idoceo.es/index.php/es/?id=158&option=com_content&view=article
- Planner y calendario: https://www.idoceo.es/index.php/es/?id=253&option=com_content&view=article
- Generador de informes: https://www.idoceo.es/index.php/es/instrucciones/el-generador-de-informes

La referencia sirve para entender capacidades y flujos de trabajo. DOCENTIA tendrá arquitectura, interfaz, textos y código propios.
