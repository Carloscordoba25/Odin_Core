# OdinCore

Plataforma SaaS en la nube para la gestión de control de acceso, visitantes, vehículos, paquetería y novedades en sedes residenciales, empresariales y universitarias.

> **Estado:** fase de descubrimiento completada. Preparación del MVP.

---

## Tabla de contenido

- [Descripción](#descripción)
- [Problema que resuelve](#problema-que-resuelve)
- [Funcionalidades](#funcionalidades)
- [Roles de usuario](#roles-de-usuario)
- [Flujo principal](#flujo-principal)
- [Arquitectura](#arquitectura)
- [Hoja de ruta](#hoja-de-ruta)
- [Estado del proyecto](#estado-del-proyecto)
- [Documentación](#documentación)
- [Stack tecnológico](#stack-tecnológico)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Primeros pasos](#primeros-pasos)
- [Equipo](#equipo)
- [Contribuir](#contribuir)
- [Seguridad y privacidad](#seguridad-y-privacidad)
- [Licencia](#licencia)

---

## Descripción

OdinCore centraliza en una sola plataforma la operación de acceso de una sede. Permite registrar ingresos y salidas con contexto (observaciones y evidencias), gestionar invitaciones digitales, controlar vehículos y paquetería, registrar novedades y notificar a los usuarios por WhatsApp, SMS, correo o notificación push.

La plataforma es multiorganización, funciona en la nube y está pensada para coexistir con la infraestructura que cada cliente ya tiene: cámaras, torniquetes y sistemas de control de acceso de distintas marcas.

## Problema que resuelve

Muchas organizaciones gestionan su acceso con llamadas telefónicas, registros físicos, cámaras o procesos informales. Esto genera:

- **Registros sin contexto:** se registra la entrada, pero no las observaciones (equipos que ingresan, seriales, autorizaciones).
- **Procesos manuales:** visitantes, paquetería y novedades se gestionan por separado.
- **Falta de reportes:** la administración no tiene información consolidada para rendir cuentas.
- **Software difícil de instalar y mantener:** requiere servidores locales y personal técnico especializado.

OdinCore responde con un flujo único: **visita, registro con contexto, aprobación en el celular y notificación.**

## Funcionalidades

### MVP (versión 1.0)

- **Ingreso y salida:** registro por QR o documento, observaciones estructuradas, hasta tres fotos por registro y operación sin conexión durante la jornada.
- **Visitantes:** invitación digital con verificación por SMS o correo, código QR con vigencia y aprobación remota de visitantes no programados.
- **Vehículos:** registro por unidad, consulta por placa y historial de ingresos.
- **Paquetería:** registro con foto, notificación al destinatario y confirmación de entrega.
- **Novedades:** incidentes, eventos y observaciones con evidencia y seguimiento.
- **Notificaciones:** WhatsApp (con plantillas aprobadas), SMS, correo y push.
- **Aplicación móvil:** para vigilantes, residentes, empleados y estudiantes.
- **Administración web:** sedes, usuarios, roles, reportes exportables (CSV y PDF) y auditoría.

### Versiones posteriores

- Preferencias de notificación y plantillas configurables.
- Personas de interés con alertas por categoría.
- Operación multisede y panel consolidado.
- Integración con cámaras, torniquetes y citofonía IP.
- Lectura automática de placas y verificación biométrica (sujeto a decisión).

## Roles de usuario

| Rol | Descripción | Canal principal |
|---|---|---|
| Administrador | Configura sedes, usuarios, reportes y auditoría. | Web |
| Vigilante | Registra ingresos, salidas, novedades y paquetes en portería. | Aplicación móvil |
| Residente / Empleado / Estudiante | Crea invitaciones, aprueba visitantes y recibe paquetes. | Aplicación móvil |
| Visitante | Verifica su identidad y presenta su QR. No requiere cuenta. | Enlace web |
| Operador de seguridad | Gestiona sedes de sus clientes con acceso delegado. | Web |

## Flujo principal

```mermaid
flowchart LR
    A[Residente crea invitación] --> B[Visitante verifica identidad]
    B --> C[Se emite QR con vigencia]
    C --> D[Vigilante valida QR en portería]
    D --> E[Se registra ingreso con observaciones]
    E --> F[Residente recibe notificación]
    F --> G[Vigilante registra salida]
```

## Arquitectura

- **Nube primero:** la plataforma funciona en la nube. Cada sede solo requiere un componente local ligero cuando la operación lo exige (continuidad en portería sin internet). Esta decisión está en evaluación.
- **Multiorganización:** cada cliente, sede y usuario pertenece a una organización. Los datos nunca se mezclan entre organizaciones.
- **Integración por adaptadores:** cada fabricante de hardware se conecta mediante una implementación de una interfaz común. Agregar una marca no cambia el modelo del dominio.
- **Trazabilidad:** toda acción de escritura queda registrada con actor, fecha, hora y sede.
- **Canales de mensajería con respaldo:** si falla WhatsApp, la notificación se envía por SMS o correo.

La documentación de arquitectura y el modelo de clases están en la carpeta `docs/`.

## Hoja de ruta

| Versión | Alcance | Estado |
|---|---|---|
| v1.0 MVP piloto | Flujo central de visitantes, ingresos, vehículos, paquetería, novedades, notificaciones, app móvil y reportes básicos. | Planeada |
| v1.1 Estabilización | Auditoría, personas de interés y preferencias de notificación. | Planeada |
| v2.0 Integraciones | Cámaras, torniquetes, citofonía IP y reportes avanzados. | Planeada |
| v3.0 Biometría y LPR | Lectura de placas y verificación biométrica. | Condicionada a decisión |

## Estado del proyecto

- [x] Descubrimiento con usuarios potenciales (formulario y análisis de resultados).
- [x] Documento de visión del producto.
- [x] Lean Canvas.
- [x] Product Requirements Document (PRD) v1.0.
- [x] Product Backlog v1.0 con épicas, historias y versiones.
- [x] Documento de historias de usuario v1.0.
- [x] Arquitectura de alto nivel v1.0.
- [x] Modelo de clases UML v1.1.
- [ ] Validación con entrevistas a profundidad (Fase 0).
- [ ] Prueba de disposición a pagar.
- [ ] Decisiones pendientes: alcance de biometría y lectura de placas, componente local, rol del operador de seguridad y tecnología móvil.
- [ ] Desarrollo del MVP.

## Documentación

| Documento | Ruta sugerida |
|---|---|
| Visión del producto | `docs/01-vision-producto.md` |
| Lean Canvas | `docs/02-lean-canvas.md` |
| Customer Discovery Report | `docs/03-customer-discovery.md` |
| Insights estratégicos | `docs/04-insights.md` |
| Product Requirements Document | `docs/05-prd.md` |
| Product Backlog | `docs/06-product-backlog.md` |
| Historias de usuario | `docs/07-historias-de-usuario.md` |
| Arquitectura de alto nivel | `docs/08-arquitectura.md` |
| Diagramas UML de clases | `docs/09-uml/` |

## Stack tecnológico

El stack está en evaluación. Las opciones candidatas, según la experiencia actual del equipo, son:

- **Backend:** Java con Spring Boot.
- **Web:** HTML, CSS y JavaScript.
- **Móvil:** PWA o aplicación nativa multiplataforma (decisión pendiente).
- **Base de datos:** PostgreSQL o SQL Server.
- **Nube:** Azure o AWS.

La decisión final se tomará con los spikes técnicos de la fase de preparación.

## Estructura del repositorio

```text
odincore/
├── docs/                  # Documentación de producto, arquitectura y diagramas
├── backend/               # Servicios de negocio (por definir)
├── web/                   # Administración web (por definir)
├── mobile/                # Aplicación móvil (por definir)
├── integrations/          # Adaptadores por fabricante de hardware
└── README.md
```

## Primeros pasos

> El código del proyecto está en preparación. Esta sección se actualizará cuando exista el primer entorno de desarrollo.

Requisitos previstos:

- Acceso al repositorio y a los entornos de prueba.
- Herramientas definidas en la decisión de stack tecnológico.

## Equipo

| Rol | Responsable |
|---|---|
| Líder comercial | Gilbert Correa |
| Líder de desarrollo | Carlos Córdoba |

## Contribuir

1. Crea una rama desde `main` con un nombre descriptivo: `feature/registro-ingreso`, `fix/sincronizacion-offline`, `docs/arquitectura`.
2. Usa mensajes de commit claros en infinitivo, por ejemplo `Agregar validación de QR vencido`.
3. Abre un Pull Request con el contexto del cambio y la historia de usuario relacionada (por ejemplo, HU-01).
4. Un revisor del equipo de desarrollo debe aprobar el cambio antes de integrarlo.

Antes de fusionar, verifica que el cambio cumple la definición de terminado del backlog: pruebas, registro de auditoría cuando hay escritura y revisión de accesibilidad en la interfaz.

## Seguridad y privacidad

- Si encuentras una vulnerabilidad, no la publiques en un issue. Repórtala directamente al líder de desarrollo.
- La plataforma maneja datos personales y podría manejar datos sensibles. Cualquier cambio que toque datos de visitantes, personas de interés o datos biométricos debe revisarse con el área legal.
- El tratamiento de datos se alinea con la Ley 1581 de 2012 y su decreto reglamentario (Colombia).
- No subas credenciales, claves ni datos reales de personas al repositorio.

## Licencia

Pendiente de definir por el equipo.
