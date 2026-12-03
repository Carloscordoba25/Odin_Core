# Architecture Decision Records (ADR) de OdinCore

Esta carpeta contiene las decisiones arquitectónicas del proyecto. Cada decisión está en su propio archivo, con contexto, alternativas, consecuencias y riesgos.

## Índice

| ADR | Título | Estado | Prioridad | Archivo |
|---|---|---|---|---|
| ADR-001 | SaaS Multiorganización | Aprobada | Alta | [ADR-001-SaaS-Multiorganizacion.md](ADR-001-SaaS-Multiorganizacion.md) |
| ADR-002 | Cloud First | Aprobada | Alta | [ADR-002-Cloud-First.md](ADR-002-Cloud-First.md) |
| ADR-003 | Arquitectura Multicanal por Perfil Operativo | Aprobada | Alta | [ADR-003-Arquitectura-Multicanal-Perfil-Operativo.md](ADR-003-Arquitectura-Multicanal-Perfil-Operativo.md) |
| ADR-004 | Componente Edge para Continuidad Operativa | Propuesta (D4) | Muy alta | [ADR-004-Componente-Edge.md](ADR-004-Componente-Edge.md) |
| ADR-005 | Integración mediante Adaptadores por Fabricante | Propuesta (SP-05) | Muy alta | [ADR-005-Adaptadores-Hardware.md](ADR-005-Adaptadores-Hardware.md) |
| ADR-006 | Canal de Respaldo para Notificaciones | Propuesta | Media | [ADR-006-Canales-Respaldo-Notificaciones.md](ADR-006-Canales-Respaldo-Notificaciones.md) |
| ADR-007 | Auditoría Inmutable | Propuesta | Alta | [ADR-007-Auditoria-Inmutable.md](ADR-007-Auditoria-Inmutable.md) |
| ADR-008 | Aislamiento de Datos Sensibles | Propuesta (DS-04) | Alta | [ADR-008-Aislamiento-Datos-Sensibles.md](ADR-008-Aislamiento-Datos-Sensibles.md) |
| ADR-009 | Persistencia Offline y Sincronización | Propuesta | Muy alta | [ADR-009-Persistencia-Offline-Sincronizacion.md](ADR-009-Persistencia-Offline-Sincronizacion.md) |

## Decisiones pendientes

Se crearán cuando se tome la decisión correspondiente, durante el Sprint 0:

- ADR-010: tecnología de aplicación móvil (PWA, Flutter o Android nativo).
- ADR-011: motor de base de datos (PostgreSQL o SQL Server).
- ADR-012: proveedor de nube (Azure o AWS).

## Estados

- **Propuesta:** en discusión, aún no aprobada.
- **Aprobada:** vigente para el desarrollo.
- **Reemplazada:** sustituida por otro ADR (se indica el número).
- **Obsoleta:** ya no aplica, sin reemplazo.

## Cómo crear un ADR nuevo

1. Copia `ADR-000-plantilla.md` con el siguiente número disponible.
2. Completa todas las secciones. Si una no aplica, indícalo en lugar de eliminarla.
3. Agrega el ADR al índice de este archivo.
4. Solicita revisión al líder de desarrollo y al líder comercial cuando la decisión afecte costos o contratos.
