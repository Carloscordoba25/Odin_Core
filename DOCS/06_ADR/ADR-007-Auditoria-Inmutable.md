# ADR-007 Auditoría Inmutable

| Campo | Valor |
|---|---|
| **Estado** | Propuesta |
| **Fecha** | Diciembre de 2026 |
| **Prioridad** | Alta |
| **Responsable** | Líder de desarrollo |

## Contexto

El producto registra accesos, cambios de roles, ediciones de registros y consultas de personas de interés. Esos datos sirven como evidencia ante conflictos internos, reclamos de clientes y auditorías de cumplimiento. La Ley 1581 de 2012 exige que el tratamiento de datos sea trazable.

## Problema

¿Cómo garantizar que el registro de acciones sea confiable y no pueda alterarse, sin impedir las correcciones ni las solicitudes legítimas de supresión de datos personales?

## Alternativas evaluadas

### Opción A: auditoría editable

El registro de acciones vive en las mismas tablas de datos y puede modificarse.

- Ventajas: implementación simple.
- Desventajas: no es evidencia confiable; cualquier error o acceso indebido altera el historial.

### Opción B: registro de solo escritura

Los eventos solo se agregan. No se modifican ni se eliminan. Una corrección se registra como un evento nuevo que referencia al anterior.

- Ventajas: evidencia confiable; trazabilidad completa.
- Desventajas: crecimiento constante de almacenamiento; correcciones más explícitas.

### Opción C: auditoría en un sistema externo

- Ventajas: separación total de la aplicación.
- Desventajas: costo adicional, integración compleja y dependencia de un tercero para cada consulta.

## Decisión tomada

Se propone la **Opción B**.

### Reglas

- Un evento de auditoría no puede modificarse.
- Un evento de auditoría no puede eliminarse.
- Una corrección se registra como un evento nuevo que referencia al evento original.
- La retención se define por política (CUM-02). El evento de purga, cuando exista, también queda registrado.

### Tratamiento de solicitudes de supresión

Cuando un titular solicita la supresión de sus datos personales, el evento de auditoría no se borra. Los datos identificatorios que contiene se reemplazan por una referencia anonimizada mediante un evento nuevo que documenta la supresión. Así se conserva la trazabilidad sin mantener el dato personal.

## Consecuencias positivas

- Evidencia confiable para cumplimiento y disputas.
- Detección de cambios indebidos por la propia estructura del registro.

## Consecuencias negativas

- Mayor almacenamiento.
- Las correcciones requieren eventos explícitos, no ediciones directas.

## Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Conflicto entre inmutabilidad y supresión de datos | Media | Alto | Anonimización mediante evento nuevo (ver sección anterior). |
| Crecimiento de almacenamiento sin control | Alta | Medio | Política de retención y archivado (CUM-02). |
| Eventos registrados con datos incorrectos | Media | Medio | Validación antes de registrar y evento de corrección. |

## Impacto en la arquitectura

- Clase EventoAuditoria (UML v1.1).
- Historias: EN-03, HU-18, HU-19 y HU-20.
- Consultas de personas de interés deben generar evento de auditoría (RF-23, RF-24).

## Referencias

- PRD v1.0: RF-23, RNF-09.
- Arquitectura de Alto Nivel v1.0: sección 7 (auditoría).
- ADR-008 y CUM-02.
