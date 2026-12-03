# Registro y Gestión de Sprints (Scrum)

Esta carpeta contiene la documentación operativa, planificación, seguimiento y cierre de cada iteración (Sprint) del proyecto. Cada ciclo tiene su propio directorio o archivo con su objetivo (*Sprint Goal*), historias comprometidas, métricas, actas de revisión y retrospectiva.

## Índice

| Sprint | Objetivo Principal (Sprint Goal) | Estado | Fechas | Documentación |
|---|---|---|---|---|
| Sprint 0 | Configuración de arquitectura, repositorios, entornos y Product Backlog inicial | Completado | Semana 1 - 2 | [SPRINT-00-Fundacion-Arquitectura.md](SPRINT-00-Fundacion-Arquitectura.md) |
| Sprint 1 | Módulo de autenticación, gestión de usuarios y núcleo base del sistema | Completado | Semana 3 - 4 | [SPRINT-01-Core-Usuarios.md](SPRINT-01-Core-Usuarios.md) |
| Sprint 2 | Desarrollo de funcionalidades principales (MVP) e integración de base de datos | En progreso | Semana 5 - 6 | [SPRINT-02-Funcionalidades-Core.md](SPRINT-02-Funcionalidades-Core.md) |
| Sprint 3 | Flujos transaccionales, validaciones de negocio y consumo de APIs externas | Planificado | Semana 7 - 8 | [SPRINT-03-Integracion-Negocio.md](SPRINT-03-Integracion-Negocio.md) |
| Sprint 4 | Pruebas integrales (QA), optimización de rendimiento y despliegue a producción | Pendiente | Semana 9 - 10 | [SPRINT-04-QA-Despliegue.md](SPRINT-04-QA-Despliegue.md) |

## Fases del Ciclo de Vida de un Sprint

Cada Sprint tiene una duración fija (Time-box de 2 semanas) y se ejecuta estrictamente bajo las siguientes fases y ceremonias:

1. **Refinamiento del Backlog (*Backlog Refinement*):** Sesión continua previa al inicio donde el *Product Owner* y el equipo detallan, dividen y estiman en *Story Points* las historias de usuario para asegurar que cumplan con la *Definition of Ready* (DoR).
2. **Planeación del Sprint (*Sprint Planning*):** Se realiza el primer día del Sprint. El equipo define el *Sprint Goal*, selecciona las historias priorizadas según su capacidad/velocidad histórica y las desglosa en tareas técnicas dentro del *Sprint Backlog*.
3. **Ejecución y Seguimiento Diario (*Daily Scrum*):** Desarrollo incremental del código bajo flujo Git. Cada día se realiza una sincronización de máximo 15 minutos enfocada en el progreso hacia el *Sprint Goal* y la detección temprana de bloqueos.
4. **Revisión del Sprint (*Sprint Review*):** Se ejecuta el penúltimo o último día de la iteración. El equipo demuestra el incremento de software funcional (*Done*) a los *stakeholders*, recolectando *feedback* para ajustar el *Product Backlog*.
5. **Retrospectiva del Sprint (*Sprint Retrospective*):** Ceremonia interna de cierre donde el equipo analiza qué funcionó bien, qué debe mejorar y define acciones concretas para optimizar la productividad y calidad en el siguiente ciclo.

## Sprints Próximos y Backlog Futuro

Se detallarán formalmente durante las sesiones de *Backlog Refinement* previas a cada iteración:

- **Sprint 5:** Analítica avanzada, reportes ejecutivos y auditoría de seguridad.
- **Sprint 6:** Mejoras post-lanzamiento basadas en métricas de uso real y deuda técnica.

## Estados de los Sprints

- **Planificado:** *Sprint Backlog* refinado y listo para iniciar.
- **En progreso:** iteración activa en fase de desarrollo y pruebas continuas.
- **En revisión:** desarrollo congelado; ejecutando *Sprint Review* y validación de criterios de aceptación.
- **Completado:** incremento aprobado bajo la *Definition of Done* (DoD) y retrospectiva documentada.
- **Cancelado:** iteración detenida por cambio crítico de prioridad de negocio (solo por decisión del *Product Owner*).

## Cómo documentar un Sprint nuevo

1. Copia `SPRINT-00-plantilla.md` con el siguiente número correlativo (`SPRINT-XX-Nombre.md`).
2. Completa la ficha técnica con el *Sprint Goal*, la capacidad del equipo y las Historias de Usuario comprometidas tras la *Sprint Planning*.
3. Actualiza el enlace y estado del Sprint en la tabla **Índice** de este archivo.
4. Al finalizar la iteración, adjunta el enlace al *Release*/PR consolidado, los acuerdos de la *Sprint Retrospective* y solicita validación al *Product Owner* y al *Scrum Master*.