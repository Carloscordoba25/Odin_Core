# Product Backlog v1.0: SecureOps

## 0. Control del documento

- **Versión:** 1.0 (borrador para refinamiento del equipo)
- **Fuente funcional:** PRD v1.0 (historias HU-01 a HU-21, requisitos RF-01 a RF-24, RNF-01 a RNF-10, decisiones D1 a D7, fases 0 a 3).
- **Supuesto de capacidad:** sprints de 2 semanas y velocidad de referencia de 40 puntos por sprint. Debe calibrarse con los primeros dos sprints reales.

## 1. Resumen del backlog

| Versión | Sprints | Puntos estimados | Objetivo |
| --- | --- | --- | --- |
| Sprint 0 (descubrimiento) | S0 | 37 | Cerrar decisiones y spikes técnicos antes del desarrollo. |
| v1.0 MVP piloto | S1 a S5 | 206 | Flujo central: visita, registro con contexto, aprobación móvil y notificación. |
| v1.1 Estabilización y Should | S6 a S7 | 47 | Corregir hallazgos del piloto y completar historias Should. |
| v2.0 Integraciones y reportes | S8 a S10 | 74 | Integración piloto con CCTV, torniquetes y reportes avanzados. |
| v3.0 Biometría y LPR | S11 a S12 | 26 | Solo si D1 lo aprueba. |

## 2. Convenciones

**Identificadores:** HU (historia de usuario), EN (habilitador técnico), AM (aplicación móvil), CUM (cumplimiento), MET (medición), PIL (piloto), OPT (optimización), TD (deuda técnica), SP (spike), DS (descubrimiento).

**Prioridad (MoSCoW):** Must, Should, Could, Won't.

**Puntos:** escala de Fibonacci (1, 2, 3, 5, 8, 13). Cualquier ítem de 13 puntos debe dividirse antes de entrar a un sprint.

**Estados:** Por refinar, Listo, En curso, En revisión, Hecho.

**Definition of Ready (DoR):** historia con criterios de aceptación, dependencias identificadas, diseño de pantalla o flujo aprobado (para ítems de interfaz) y estimación acordada por el equipo.

**Definition of Done (DoD):** código revisado, pruebas automatizadas de los criterios de aceptación, registro de auditoría cuando hay escritura (RNF-09), accesibilidad verificada en la interfaz (RNF-06), documentación técnica mínima, desplegado en el entorno de pruebas y aprobado por el product owner.

## 3. Épicas

| ID | Épica | Objetivo | Versión | Refs PRD |
| --- | --- | --- | --- | --- |
| E-01 | Plataforma base y administración | Organizaciones, sedes, usuarios, roles y auditoría. | v1.0 | RF-21, RF-23, RNF-04, RNF-08, RNF-09 |
| E-02 | Control de ingreso y salida | Registro de accesos con contexto y operación sin conexión. | v1.0 | RF-01 a RF-05, RNF-03 |
| E-03 | Gestión de visitantes | Invitaciones, verificación, QR y aprobación remota. | v1.0 | RF-06 a RF-10 |
| E-04 | Gestión vehicular | Registro de vehículos e ingreso vehicular. | v1.0 | RF-11 a RF-13 |
| E-05 | Paquetería | Registro, notificación y confirmación de entrega. | v1.0 | RF-14 a RF-16 |
| E-06 | Novedades | Incidentes, eventos y observaciones con evidencia. | v1.0 | RF-17, RF-18 |
| E-07 | Notificaciones | Canales WhatsApp, SMS, correo y push. | v1.0 | RF-19, RF-20 |
| E-08 | Aplicación móvil | Experiencia por rol y accesibilidad. | v1.0 | RNF-06, RNF-07 |
| E-09 | Reportes | Reportes básicos y avanzados. | v1.0 y v2.0 | RF-22 |
| E-10 | Personas de interés | Registro y alertas por categoría. | v1.1 y v2.0 | RF-24, D5 |
| E-11 | Integraciones de hardware | CCTV, torniquetes, citofonía, LPR y biometría. | v2.0 y v3.0 | RNF-10, D1, D4 |
| E-12 | Cumplimiento, seguridad e infraestructura | Privacidad, cifrado, disponibilidad y rendimiento. | v1.0 | RNF-01, RNF-02, RNF-04, RNF-05 |
| E-13 | Piloto, medición y operación | Puesta en marcha, métricas y estabilización. | v1.0 y v1.1 | M-01 a M-07 |
| E-14 | Descubrimiento y validación | Decisiones y validaciones previas al desarrollo. | Sprint 0 | D1 a D7, HP1 a HP10 |

## 4. Mapa de sprints (versión 1.0)

| Sprint | Ítems principales | Puntos |
| --- | --- | --- |
| S1 | EN-01, EN-02, EN-04, EN-05, EN-06, HU-16, CUM-01 | 40 |
| S2 | EN-03, EN-09, HU-01, HU-02, HU-03, HU-09, HU-15, PIL-02, AM-01 | 41 |
| S3 | EN-07, EN-08, HU-05, HU-06, AM-02, CUM-02 | 44 |
| S4 | HU-04, HU-07, HU-08, HU-10, AM-03, AM-05 | 42 |
| S5 | HU-11, HU-12, HU-13, HU-14, HU-17, AM-04, MET-01, PIL-01 | 42 |

Tras S5 hay dos semanas de estabilización con la sede piloto antes de declarar la versión 1.0 lista para producción piloto.

## 5. Backlog por versión

### 5.1 Sprint 0: descubrimiento y spikes

| ID | Ítem | Prioridad | Pts | Dependencias y refs |
| --- | --- | --- | --- | --- |
| DS-01 | Entrevistas en profundidad con los tres contactos disponibles y ampliación a 15 participantes. | Must | 5 | HP1, HP2, HP3 |
| DS-02 | Encuesta complementaria a vigilantes, universidades y empresas de seguridad. | Must | 3 | HP4, HP5 |
| DS-03 | Prueba de disposición a pagar con tres planes de referencia. | Must | 5 | D2, HP1 |
| DS-04 | Concepto legal sobre datos biométricos y de discapacidad (Ley 1581 de 2012). | Must | 3 | RNF-05, R6, D5 |
| DS-05 | Benchmark del software actual de Thor (costo, funciones, quejas). | Should | 3 | HP6 |
| DS-06 | Reunión con Thor sobre rol y condiciones comerciales. | Must | 2 | D3, HP6, HU-20 |
| DS-07 | Sesión de priorización MoSCoW con decisión sobre biometría y LPR. | Must | 2 | D1, HP7 |
| DS-08 | Decisión sobre componente local (edge) y comunicación de la visión. | Must | 1 | D4, RNF-10 |
| SP-01 | Spike: plantillas de WhatsApp y selección de proveedor autorizado. | Must | 3 | D7, HU-15 |
| SP-02 | Spike: QR firmado con validación offline. | Must | 5 | RF-08, RF-09, RNF-03 |
| SP-03 | Spike: tecnología móvil (nativa o multiplataforma). | Must | 3 | D6, AM-01 a AM-05 |
| SP-04 | Spike: proveedores de SMS y correo, y flujo de códigos de verificación. | Must | 2 | RF-07, HU-05 |

### 5.2 v1.0 MVP piloto

**Habilitadores técnicos**

| ID | Ítem | Prioridad | Pts | Sprint | Dependencias y refs |
| --- | --- | --- | --- | --- | --- |
| EN-01 | Modelo multiorganización: aislamiento de datos por cliente y por sede. | Must | 8 | S1 | SP-03; RF-21; RNF-08 |
| EN-02 | Autenticación, roles (RBAC) y MFA para administradores. | Must | 8 | S1 | RNF-04 |
| EN-03 | Captura de auditoría en toda acción de escritura. | Must | 5 | S2 | RNF-09, RF-23 |
| EN-04 | TLS 1.2 o superior y cifrado en reposo. | Must | 3 | S1 | RNF-04 |
| EN-05 | Infraestructura cloud, CI/CD, monitoreo y respaldos. | Must | 8 | S1 | RNF-02 |
| EN-06 | Pruebas de rendimiento de operaciones comunes. | Must | 3 | S1 | RNF-01 |
| EN-07 | Módulo de consentimientos y aviso de privacidad. | Must | 5 | S3 | RNF-05; CUM-01 |
| EN-08 | Motor de sincronización offline con reglas de conflicto. | Must | 13 | S3 | RNF-03; SP-02 |
| EN-09 | Almacenamiento seguro de evidencias fotográficas. | Must | 3 | S2 | RF-04, RF-14, RF-17 |

**Historias de usuario**

| ID | Ítem | Prioridad | Pts | Sprint | Dependencias y refs |
| --- | --- | --- | --- | --- | --- |
| HU-16 | Gestionar sedes, usuarios y roles. | Must | 8 | S1 | EN-01, EN-02; RF-21 |
| HU-01 | Registrar ingreso con QR o documento. | Must | 8 | S2 | HU-16, EN-01; RF-01, RF-02, RF-05 |
| HU-02 | Observaciones estructuradas y fotos en el registro. | Must | 5 | S2 | EN-09; RF-03, RF-04 |
| HU-03 | Registrar salida. | Must | 2 | S2 | HU-01; RF-01 |
| HU-04 | Operar sin conexión y sincronizar. Dividir en dos sub-historias al refinar. | Must | 13 | S4 | EN-08; RNF-03 |
| HU-05 | Crear invitación con verificación por SMS o correo. | Must | 8 | S3 | SP-04; RF-06, RF-07, RF-08 |
| HU-06 | Visitante verifica identidad y recibe QR sin cuenta. | Must | 5 | S3 | HU-05; RF-07, RF-08 |
| HU-07 | Validar QR o código temporal en línea y sin conexión. | Must | 5 | S4 | HU-05, EN-08, SP-02; RF-09 |
| HU-08 | Aprobación remota de visitante no programado. | Must | 8 | S4 | AM-05, AM-03; RF-10 |
| HU-09 | Registrar vehículos por unidad. | Must | 3 | S2 | HU-16; RF-11 |
| HU-10 | Ingreso vehicular con observaciones e historial por placa. | Must | 5 | S4 | HU-09, HU-02; RF-12, RF-13 |
| HU-11 | Registrar paquete con foto y notificar al destinatario. | Must | 5 | S5 | HU-15; RF-14, RF-15 |
| HU-12 | Confirmar entrega con nombre, documento y foto. | Must | 5 | S5 | HU-11; RF-16 |
| HU-13 | Registrar novedades con evidencia. | Must | 5 | S5 | EN-09; RF-17, RF-18 |
| HU-14 | Consultar novedades por fecha, sede y estado. | Must | 3 | S5 | HU-13; RF-17 |
| HU-15 | Notificaciones por WhatsApp, SMS, correo y push. | Must | 8 | S2 | SP-01, PIL-02, SP-04; RF-19, RF-20 |
| HU-17 | Reportes básicos exportables a CSV y PDF. | Must | 8 | S5 | HU-01, HU-11, HU-13; RF-22 |

**Aplicación móvil**

| ID | Ítem | Prioridad | Pts | Sprint | Dependencias y refs |
| --- | --- | --- | --- | --- | --- |
| AM-01 | Inicio de sesión y navegación por rol. | Must | 5 | S2 | SP-03, EN-02; RNF-07 |
| AM-02 | Pantallas del vigilante: ingreso, salida, novedades y paquetes. | Must | 8 | S3 | HU-01, HU-02; RNF-01 |
| AM-03 | Pantallas del residente: invitaciones, aprobaciones y paquetes. | Must | 8 | S4 | HU-05, HU-08 |
| AM-04 | Accesibilidad base: lector de pantalla, alto contraste y tamaños de texto. | Must | 5 | S5 | RNF-06 |
| AM-05 | Notificaciones push para Android e iOS. | Must | 3 | S4 | SP-03; RF-19 |

**Cumplimiento, medición y piloto**

| ID | Ítem | Prioridad | Pts | Sprint | Dependencias y refs |
| --- | --- | --- | --- | --- | --- |
| CUM-01 | Aviso de privacidad y autorización de tratamiento publicados. | Must | 2 | S1 | DS-04 |
| CUM-02 | Política de retención y supresión de datos. | Must | 5 | S3 | EN-07; RNF-05 |
| PIL-02 | Plantillas de WhatsApp aprobadas por Meta. | Must | 2 | S2 | SP-01, D7 |
| MET-01 | Eventos de analítica para M-01 a M-04. | Must | 5 | S5 | HU-01, HU-13, AM-02 |
| PIL-01 | Puesta en marcha de la sede piloto y capacitación de vigilantes. | Must | 3 | S5 | DS-08, AM-02 |

### 5.3 v1.1: estabilización y Should

| ID | Ítem | Prioridad | Pts | Dependencias y refs |
| --- | --- | --- | --- | --- |
| HU-18 | Consultar la auditoría desde la administración. | Should | 5 | EN-03; RF-23 |
| HU-19 | Personas de interés con categorías positiva y operativa, y alerta al vigilante. | Should | 8 | D5; RF-24 |
| HU-20 | Operador de seguridad que gestiona sedes de varios clientes sin compartir credenciales. | Should | 13 | D3, DS-06; EN-01 |
| HU-25 | Preferencias de notificación por usuario. | Should | 3 | HU-15; RF-19 |
| HU-26 | Plantillas de mensajes configurables por el administrador. | Should | 5 | HU-15; PIL-02 |
| OPT-01 | Optimización del tiempo de registro de ingreso según M-01. | Should | 5 | MET-01 |
| TD-01 | Reserva de deuda técnica y defectos del piloto (15 % de cada sprint). | Must | 8 | Hallazgos del piloto |

### 5.4 v2.0: integraciones y reportes avanzados

| ID | Ítem | Prioridad | Pts | Dependencias y refs |
| --- | --- | --- | --- | --- |
| EN-10 | Componente local (edge) para dispositivos de acceso. | Must | 13 | D4; RNF-10 |
| SP-05 | Spike: SDK o API de Hikvision y Hilook. | Must | 3 | Decisión de marca piloto |
| HU-21 | CCTV de marca piloto aporta imagen a una novedad. | Could | 13 | EN-10, SP-05; Insight 6 |
| HU-22 | Apertura de torniquetes o talanqueras desde la app. | Could | 13 | EN-10; RNF-10 |
| HU-23 | Citofonía IP: notificar y atender visitantes desde portería. | Could | 8 | EN-10; compatibilidad por modelo |
| HU-27 | Reportes avanzados de tendencias e indicadores por sede. | Could | 8 | HU-17 |
| HU-28 | Personas de interés categoría informativa, con consentimiento expreso. | Should | 5 | D5, CUM-03; RF-24 |
| CUM-03 | Revisión legal y flujo de consentimiento para datos de discapacidad o salud. | Must | 3 | DS-04 |
| HU-29 | Operación multisede con panel consolidado para organizaciones. | Should | 8 | HU-20, EN-01 |

### 5.5 v3.0: biometría y LPR (condicionada a D1)

| ID | Ítem | Prioridad | Pts | Dependencias y refs |
| --- | --- | --- | --- | --- |
| HU-24 | Lectura automática de placas asociada a la lista de vehículos. | Could | 13 | D1, proveedor de LPR; RF-12 |
| HU-30 | Verificación biométrica facial o de huella en el punto de acceso. | Could | 13 | D1, CUM-03, DS-04 |

## 6. Criterios de aceptación de ítems nuevos

Los ítems de la sección 5 con código HU-22 a HU-30 y HU-25 a HU-26 no están en el PRD v1.0 con criterios propios. Estos son los criterios base:

- **HU-22:** Dado un vigilante autorizado, cuando solicita abrir una talanquera desde la app, entonces la apertura se registra en auditoría y el comando tarda menos de 3 segundos en línea.
- **HU-23:** Dado un visitante en portería, cuando el citófono llama a un residente, entonces la llamada queda registrada y el residente puede responder desde la app.
- **HU-25:** Dado un usuario, cuando desactiva un canal de notificación, entonces no recibe notificaciones por ese canal, salvo las de seguridad.
- **HU-26:** Dado un administrador, cuando edita una plantilla, entonces el cambio pasa por aprobación previa a su uso con WhatsApp.
- **HU-27:** Dado un administrador, cuando selecciona un rango de fechas, entonces el reporte de tendencias se genera en menos de 5 segundos para hasta 12 meses de datos.
- **HU-29:** Dado un operador con acceso a varias sedes, cuando consulta el panel, entonces ve indicadores consolidados sin acceder a datos de otras organizaciones.
- **HU-30:** Solo se activa después de la aprobación de D1 y de la revisión legal (CUM-03).

## 7. Dependencias críticas

- **SP-03 → EN-01, AM-01:** la elección de tecnología móvil y la arquitectura multiorganización deben cerrarse antes del sprint 1.
- **SP-01 y PIL-02 → HU-15:** sin plantillas aprobadas, las notificaciones por WhatsApp no pueden probarse en el piloto. La aprobación puede tardar; por eso se inicia en Sprint 0.
- **SP-02 → EN-08 → HU-04 y HU-07:** la validación offline depende de la estrategia de QR firmado.
- **EN-08 → HU-04:** la sincronización es la historia de mayor riesgo del MVP.
- **DS-04 → CUM-01 y CUM-03:** el concepto legal condiciona el aviso de privacidad y la categoría informativa.
- **EN-10 → HU-21, HU-22, HU-23:** ninguna integración de hardware se desarrolla sin el componente local.

## 8. Decisiones que bloquean ítems

| Decisión | Ítems bloqueados | Fecha límite |
| --- | --- | --- |
| D1 Biometría y LPR en el MVP | HU-24, HU-30, DS-07 | Fin de Sprint 0 |
| D2 Modelo de comercialización | DS-03 y configuración de planes en EN-01 | Fin de Sprint 0 |
| D3 Rol de Thor | HU-20, HU-29, EN-01 (multiorganización) | Fin de Sprint 0 |
| D4 Componente local | EN-10, DS-08 | Fin de Sprint 0 |
| D5 Personas de interés sensibles | HU-19 (categoría informativa), HU-28, CUM-03 | Antes de Sprint 4 |
| D6 Tecnología móvil | AM-01 a AM-05 | Fin de Sprint 0 (SP-03) |
| D7 Proveedor de WhatsApp | HU-15, PIL-02 | Fin de Sprint 0 (SP-01) |

## 9. Trazabilidad de métricas a ítems

| Métrica | Ítems que la habilitan |
| --- | --- |
| M-01 Tiempo de registro de ingreso | HU-01, HU-07, AM-02, MET-01, OPT-01 |
| M-02 Uso de invitaciones digitales | HU-05, HU-06, MET-01 |
| M-03 Novedades con contexto | HU-02, HU-13, MET-01 |
| M-04 Uso activo de la app | AM-02, AM-03, MET-01 |
| M-05 Satisfacción | PIL-01, encuesta de cierre del piloto |
| M-06 Disponibilidad | EN-05 |
| M-07 Compromiso comercial | DS-06, DS-03 |

## 10. Supuestos y preguntas abiertas

- **Velocidad:** 40 puntos por sprint es una referencia. Si el equipo rinde menos, el alcance del MVP se recorta por prioridad, no por calidad de la sincronización offline.
- **HU-04:** con 13 puntos está en el límite. Debe dividirse en sincronización de registros y reglas de conflicto antes de entrar a S4.
- **Equipo:** el backlog asume roles de backend, frontend móvil, frontend web, diseño, QA y product owner. Si falta un rol, los ítems de AM y EN deben redistribuirse.
- **Piloto:** el plan asume una sede de Thor disponible desde S5. Si no hay sede, el piloto se retrasa, no el desarrollo.
- **Preguntas abiertas:** ¿quién aprueba las plantillas de WhatsApp en la organización?, ¿quién tiene acceso a la información de personas de interés?, ¿qué SLA se ofrece al piloto?

## 11. Historial de cambios

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 1.0 | Diciembre de 2026 | Creación del backlog a partir del PRD v1.0. |
