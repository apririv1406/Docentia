# Programación curricular de DOCENTIA

## Objetivo

Construir una programación curricular integrada con Clases, Planner, Cuaderno de notas, Rúbricas, Diario e Informes. El objetivo de uso es que el docente importe una vez el currículo oficial de su contexto y después pueda concretar su programación sin transcribir manualmente competencias, criterios ni saberes.

No es un módulo aislado ni un generador de documentos desconectado del trabajo diario.

## Principios de producto

1. **Importar una vez, reutilizar en todas partes.** El currículo oficial se incorpora a la clase y queda disponible desde la programación, las situaciones de aprendizaje y la evaluación.
2. **La fuente oficial no se modifica.** El paquete curricular se conserva como referencia versionada. Las adaptaciones, notas y secuenciaciones del docente se guardan en su programación, nunca sobre el catálogo oficial.
3. **La evaluación se apoya en criterios.** Las actividades y evidencias pueden vincularse a uno o varios criterios. Las calificaciones alimentan el seguimiento de criterios y competencias según la configuración explícita del docente.
4. **No imponer una metodología.** El docente puede organizar su programación por situaciones, unidades, proyectos o secuencias propias, sin obligarle a usar una única plantilla.
5. **Pocos pasos.** Seleccionar contexto, importar currículo, crear situación, añadir actividades y evaluar. Las relaciones curriculares deben poder seleccionarse desde la propia actividad.
6. **Trazabilidad.** Cada elemento oficial conserva código, denominación, texto, norma, anexo y versión de origen.
7. **Privacidad y compatibilidad.** Los datos de programación del docente se guardan dentro del JSON de usuario existente, con inicialización perezosa y sin alterar datos previos ni requerir una migración D1 salvo necesidad demostrada.

## Alcance curricular

La arquitectura debe admitir:
- País / marco estatal.
- Comunidad o administración educativa.
- Etapa y curso/ciclo.
- Materia, área o ámbito.
- Curso académico.
- Norma, anexos, fecha de vigencia y versión del paquete.

La primera fuente regional que se incorpora será Andalucía. La arquitectura no debe codificar Andalucía como única comunidad.

### Fuentes oficiales de referencia localizadas

- Ministerio de Educación, currículo LOMLOE: https://educagob.educacionfpydeportes.gob.es/curriculo/curriculo-lomloe.html
- Andalucía, ESO, Orden de 30 de mayo de 2023 (BOJA): https://www.juntadeandalucia.es/boja/2023/104/36
- Andalucía, Primaria, Orden de 30 de mayo de 2023 (BOJA): https://www.juntadeandalucia.es/boja/2023/104/39
- Andalucía, Bachillerato, Orden de 30 de mayo de 2023 (BOJA): https://www.juntadeandalucia.es/boja/2023/104/37

La Orden andaluza de ESO indica que los anexos curriculares contienen competencias específicas, criterios de evaluación y saberes básicos; y que las situaciones de aprendizaje integran elementos curriculares. En ESO, la evaluación toma como referentes los criterios de evaluación y a través de ellos se mide el grado de desarrollo de las competencias específicas. La implementación debe respetar el texto normativo consolidado y las aclaraciones o modificaciones posteriores: no convertir una regla normativa antigua en lógica rígida de la aplicación.

## Modelo conceptual

### Catálogo curricular (contenido oficial, versionado)

- `curriculumPackage`: jurisdiction, stage, course/cycle, subject, academic applicability, regulation, annex, source URL, publication/effective dates, package version, verification date.
- `competency`: official code, description, order.
- `criterion`: official code, description, competency reference, course/cycle, order.
- `basicKnowledge`: official code, description, block, course/cycle, linked criteria when the source explicitly establishes the relationship.
- `keyCompetency` and `exitProfileDescriptor`: where the official curriculum provides them.

No se inferirán relaciones oficiales que la norma no establezca. Las relaciones pedagógicas creadas por el docente se marcarán como propias.

### Programación del docente (datos privados)

- `curriculumSetup`: paquete elegido y datos de contexto de la clase.
- `programPlan`: secuenciación temporal y organización del curso.
- `learningSituations`: título, reto/contexto, justificación, producto final, metodología, atención a la diversidad, fechas, estado y orden.
- `learningSituationLinks`: referencias a competencias, criterios y saberes elegidos.
- `activities`: tareas, sesiones o actividades vinculadas a una situación; descripción, fecha, duración, recursos, instrucciones y estado.
- `assessmentInstruments`: pruebas, rúbricas, listas de cotejo, observación, proyectos y otros instrumentos.
- `evidence`: evidencias por alumno y actividad.
- `criterionAssessments`: valoración por alumno y criterio, con instrumento, evidencia, fecha, escala y observaciones.
- `teacherMappings`: ponderaciones, reglas de cálculo o relaciones que el docente configura, separadas de las referencias oficiales.

Los nombres son conceptuales; deben adaptarse al patrón de datos existente en `suite.js` y no crear tablas ni duplicar el estado global.

## Flujo de usuario propuesto

### 1. Configurar la clase

Desde una clase nueva o existente: **Programación** > Configurar currículo. El asistente pide comunidad, etapa, curso, materia y curso académico. Si la clase ya tiene esos datos, se precargan.

### 2. Importar el currículo

Mostrar el paquete oficial que coincide con la selección, su norma, fecha y fuente. Antes de importar, enseñar un resumen de competencias, criterios y saberes. La acción importa el catálogo a la programación de esa clase sin tocar notas, alumnado ni otras clases.

Debe existir opción de revisar o cambiar la selección antes de confirmar. La actualización de un paquete oficial nunca debe sobrescribir las personalizaciones del docente.

### 3. Crear situaciones de aprendizaje

Crear una situación con un formulario corto: título, descripción/reto, producto final y fechas. La selección de criterios, competencias y saberes se hace mediante buscador y filtros, mostrando códigos y texto completo. No obligar a cumplimentar todos los campos pedagógicos opcionales.

### 4. Añadir actividades

Dentro de la situación, añadir actividades de forma rápida: título, tipo, fecha/sesión, descripción, recursos e instrumento de evaluación. Permitir asociar uno o varios criterios desde la propia actividad y reutilizar asociaciones de la situación.

### 5. Evaluar

Desde la actividad, el docente puede registrar evidencias o calificar al alumnado. Desde el cuaderno, puede consultar y actualizar la valoración de criterios sin navegar a otro módulo. Debe quedar claro qué nota es una calificación de actividad y qué valoración es el grado de consecución de un criterio: no son automáticamente lo mismo.

### 6. Consultar seguimiento

Mostrar cobertura de criterios (trabajados / pendientes), evidencias registradas y progreso individual y grupal. Evitar porcentajes o notas globales engañosas cuando no hay evidencias suficientes. Las reglas de síntesis deben ser visibles y configurables.

## Integración entre módulos

- **Clase:** contexto curricular, situaciones y programación.
- **Planner:** las actividades y sesiones de las situaciones aparecen en el calendario; crear una sesión desde Planner puede asociarla a una situación.
- **Cuaderno:** columnas y actividades evaluables pueden vincularse a criterios; el docente puede registrar valoraciones sin duplicar la introducción.
- **Alumnado:** ficha con evidencias, valoraciones de criterios y observaciones.
- **Rúbricas:** instrumentos reutilizables vinculados a actividades y criterios.
- **Diario:** sesión realizada, incidencias y reflexión docente; puede enlazarse a la actividad planificada.
- **Informes:** progreso por alumno, criterio, competencia, situación y grupo.

## Plan de implementación

### Fase 0 — Base segura y catálogo piloto
- Definir estructura de paquetes curriculares y referencias.
- Seleccionar una materia/curso piloto de Andalucía.
- Extraer y validar los datos curriculares contra el anexo oficial.
- No usar datos de demostración como si fueran currículo oficial.
- Añadir pruebas de integridad, duplicados, códigos y relaciones.

### Fase 1 — Programación en una clase
- Nueva sección Programación.
- Configuración curricular por clase.
- Importación y consulta del catálogo.
- Creación, edición, ordenación y archivo de situaciones de aprendizaje.
- Selección de elementos curriculares con buscador.

### Fase 2 — Actividades y Planner
- Actividades asociadas a situaciones y criterios.
- Sincronización de sesiones con Planner y Diario.
- Recursos reutilizables.

### Fase 3 — Evaluación competencial
- Instrumentos, rúbricas y evidencias.
- Valoración por criterio y alumno.
- Integración con Cuaderno y ficha del alumno.
- Reglas de síntesis configurables y explicadas.

### Fase 4 — Informes y ampliación territorial
- Informes y exportación.
- Incorporar más materias, etapas y comunidades mediante paquetes versionados.

## Piloto funcional

El repositorio ya contiene un grupo demostrativo de 2.º ESO de Matemáticas. Puede utilizarse como escenario de pruebas para validar el flujo de Andalucía, siempre que se identifique claramente como demostración y no se modifiquen sus notas o alumnado. La primera importación real debe ser reversible y no alterar las demás clases.

## Criterios de aceptación

- El docente puede seleccionar contexto curricular sin conocer códigos normativos.
- El currículo oficial se carga una sola vez y puede consultarse desde Programación.
- Cada situación permite vincular criterios y saberes sin escribirlos manualmente.
- Las actividades se vinculan a sesiones y criterios.
- Las valoraciones y evidencias son visibles desde la ficha del alumno y el seguimiento de criterios.
- El cuaderno conserva las notas numéricas existentes.
- La actualización de catálogos no sobrescribe programaciones personales.
- No se pierde ni modifica ningún dato existente.
- La interfaz se puede utilizar cómodamente en ordenador y tablet, con formularios cortos y búsquedas rápidas.

## Decisiones pendientes antes de cargar catálogos completos

- Confirmar si el primer piloto debe ser 2.º ESO Matemáticas (grupo de demostración existente).
- Validar la estructura exacta de los anexos curriculares oficiales y la vigencia normativa antes de publicar cada paquete.
- Definir escalas y reglas de síntesis de criterios como opciones del docente, nunca como promedios automáticos supuestos.
