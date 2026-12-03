# ADR-009 Persistencia Offline y Sincronización

| Campo | Valor |
|---|---|
| **Estado** | Propuesta |
| **Fecha** | Diciembre de 2026 |
| **Prioridad** | Muy alta |
| **Responsable** | Líder de desarrollo |

## Contexto

La portería debe seguir registrando accesos sin internet durante una jornada completa (RNF-03). El punto de mayor riesgo técnico del MVP es la sincronización: la historia HU-04 tiene 13 puntos y debe dividirse antes del sprint 4 (Product Backlog v1.0). Este ADR no existía como documento independiente, pero la dependencia es transversal al producto.

## Problema

¿Cómo registrar y validar accesos sin conexión, sincronizarlos sin pérdida y resolver conflictos sin comprometer la trazabilidad?

## Alternativas evaluadas

### Opción A: sin persistencia local

La aplicación requiere conexión para cada operación.

- Ventajas: un solo origen de verdad, sin conflictos.
- Desventajas: la portería se detiene con cada corte.

### Opción B: persistencia local con cola de sincronización

El dispositivo conserva las invitaciones vigentes, los datos de residentes y los eventos del turno. Los eventos se sincronizan al recuperar la conexión, con reglas explícitas para los conflictos.

- Ventajas: continuidad operativa; experiencia del vigilante sin interrupciones.
- Desventajas: complejidad alta; datos potencialmente desactualizados durante el corte.

### Opción C: replicación bidireccional completa

Todos los datos se replican en cada dispositivo y se sincronizan en ambos sentidos.

- Ventajas: operación completa sin conexión.
- Desventajas: almacenamiento y seguridad del dispositivo; riesgo de exposición de datos de otras sedes; alto costo.

## Decisión tomada

Se propone la **Opción B**, con alcance acotado a lo necesario para la portería:

- Invitaciones vigentes de la sede.
- Lista de residentes y unidades de la sede.
- Eventos del turno en curso.

### Reglas de conflicto

| Situación | Resolución |
|---|---|
| Dos ingresos simultáneos del mismo visitante | Se conservan ambos y se marcan para revisión. |
| QR usado en línea y sin conexión | Se rechaza el segundo uso y el intento queda como conflicto. |
| Residente desactivado durante el corte | El estado lo define la nube; la observación local se conserva. |
| Evento que no puede aplicarse | Nunca se descarta: se marca como conflicto y se resuelve con un evento nuevo (ADR-007). |

### Trazabilidad de eventos sin conexión

Cada evento registra la marca de tiempo local, el identificador del dispositivo, la versión de los datos con los que se validó y su estado de sincronización.

## Consecuencias positivas

- Continuidad operativa durante cortes de internet.
- Menor dependencia de la red en la operación diaria.
- Trazabilidad completa también para eventos sin conexión.

## Consecuencias negativas

- Complejidad alta en el motor de sincronización.
- Posibilidad de validar un QR con datos desactualizados.
- Necesidad de cifrado y control de acceso en el dispositivo.

## Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Sobreuso de un QR por validación simultánea | Media | Medio | Reglas de conflicto y QR firmado validable sin conexión (SP-02). |
| Pérdida o robo del dispositivo con datos locales | Media | Alto | Cifrado en el dispositivo y borrado remoto. |
| Reloj del dispositivo desincronizado | Media | Medio | Sincronización horaria y marca de tiempo de la nube al sincronizar. |
| Estimación insuficiente de HU-04 | Alta | Alto | Dividir en sub-historias antes del sprint 4 y spike previo. |

## Impacto en la arquitectura

- Clase ConflictoSincronizacion (UML v1.1).
- Componente local (ADR-004) y aplicación móvil (ADR-003).
- Historias: EN-08, HU-04, HU-07, SP-02.

## Referencias

- PRD v1.0: RNF-03, RF-09.
- Arquitectura de Alto Nivel v1.0: flujo 4 y sección 10.
- Product Backlog v1.0: EN-08, HU-04, SP-02.
