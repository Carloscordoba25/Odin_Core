# Documento de Historias de Usuario v1.0: SecureOps

Preparado por Claude · Diciembre de 2026 · Basado en el PRD v1.0 y el Product Backlog v1.0

## 0. Control del documento y resumen

Este documento organiza las historias de usuario por versión, épica e historia. Los puntos y prioridades coinciden con el Product Backlog v1.0. Los habilitadores técnicos (EN, CUM, MET, PIL, OPT, TD) no son historias de usuario, pero aparecen al final de cada versión para completar el alcance.

| Versión | Épicas | Historias | Puntos de historias | Puntos totales |
| --- | --- | --- | --- | --- |
| v1.0 MVP piloto | 9 | 22 | 133 | 206 |
| v1.1 Estabilización y Should | 3 | 5 | 34 | 47 |
| v2.0 Integraciones y reportes | 4 | 6 | 55 | 74 |
| v3.0 Biometría y LPR | 1 | 2 | 26 | 26 |

**Formato de historia:** Como \[rol\], quiero \[acción\], para \[beneficio\].

**Prioridad:** Must, Should, Could (MoSCoW). **Puntos:** escala de Fibonacci.

## 1. Versión 1.0: MVP piloto

### Épica E-01: Plataforma base y administración

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-16 | Como administrador, quiero gestionar sedes, usuarios y roles, para controlar quién hace qué. | Must | 8 | El alta de un usuario asigna rol y sede. Los cambios de rol quedan auditados. |

### Épica E-02: Control de ingreso y salida

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-01 | Como vigilante, quiero registrar el ingreso con QR o documento, para dejar trazabilidad del acceso. | Must | 8 | Muestra nombre, unidad y estado en 3 segundos o menos. Bloquea residentes inactivos e informa el motivo. |
| HU-02 | Como vigilante, quiero agregar observaciones estructuradas y fotos al registro, para documentar equipos y autorizaciones. | Must | 5 | Hasta tres fotos por registro. La observación queda guardada con el registro. |
| HU-03 | Como vigilante, quiero registrar la salida, para cerrar el ciclo del acceso. | Must | 2 | La salida queda asociada al ingreso correspondiente. |
| HU-04 | Como vigilante, quiero seguir registrando accesos sin internet, para que la portería no se detenga. (Dividir en dos sub-historias al refinar.) | Must | 13 | Opera 8 horas sin conexión. Sincroniza sin pérdida de datos. Los conflictos pasan a revisión del administrador. |

### Épica E-03: Gestión de visitantes

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-05 | Como residente, quiero crear una invitación con fecha y vigencia, para que mi visitante ingrese sin llamadas. | Must | 8 | No se emite QR sin verificación del visitante. La vigencia y el número de usos son configurables. |
| HU-06 | Como visitante, quiero verificar mi identidad y recibir mi QR sin crear cuenta, para ingresar sin trámites adicionales. | Must | 5 | El código temporal llega por SMS o correo. El QR expira al vencer la vigencia. |
| HU-07 | Como vigilante, quiero validar un QR o código temporal, para confirmar el ingreso en segundos. | Must | 5 | Un QR vencido o ya usado se rechaza y el intento queda registrado. Una persona de interés muestra alerta sin datos sensibles. |
| HU-08 | Como residente, quiero aprobar o rechazar desde mi celular a un visitante no programado, para decidir sin llamadas. | Must | 8 | El residente recibe notificación push. La decisión llega a la app del vigilante. |

### Épica E-04: Gestión vehicular

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-09 | Como residente, quiero registrar mis vehículos, para que el vigilante los reconozca. | Must | 3 | La placa es obligatoria. El vehículo queda asociado a la unidad. |
| HU-10 | Como vigilante, quiero registrar el ingreso vehicular con observaciones y consultar el historial por placa, para tener trazabilidad de vehículos. | Must | 5 | Consulta por placa manual. El historial muestra los últimos ingresos. |

### Épica E-05: Paquetería

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-11 | Como vigilante, quiero registrar un paquete con foto y destinatario, para que el residente sea notificado. | Must | 5 | Se envía notificación al destinatario por WhatsApp, o por el canal de respaldo. |
| HU-12 | Como residente, quiero confirmar la entrega de mi paquete, para tener evidencia de recepción. | Must | 5 | La entrega registra nombre, documento y foto de quien recibe. |

### Épica E-06: Novedades

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-13 | Como vigilante, quiero registrar novedades con evidencia, para documentar incidentes y eventos. | Must | 5 | Cada novedad tiene tipo, prioridad y estado. Se vincula a sede, puerta o persona. |
| HU-14 | Como administrador, quiero consultar las novedades, para dar seguimiento. | Must | 3 | Filtros por fecha, sede y estado. |

### Épica E-07: Notificaciones

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-15 | Como usuario, quiero recibir notificaciones por WhatsApp, SMS, correo o push, para enterarme por el canal que uso. | Must | 8 | El estado de entrega de cada notificación queda registrado. Si falla un canal, se usa el de respaldo. |

### Épica E-08: Aplicación móvil (historias de experiencia)

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| AM-01 | Como usuario, quiero iniciar sesión y ver la aplicación de mi rol, para encontrar mis acciones rápido. | Must | 5 | La navegación cambia según el rol. |
| AM-02 | Como vigilante, quiero operar ingresos, salidas, novedades y paquetes desde el celular, para trabajar en la portería. | Must | 8 | Las acciones principales requieren dos toques o menos. |
| AM-03 | Como residente, quiero gestionar invitaciones, aprobaciones y paquetes, para resolver todo desde la app. | Must | 8 | Aprobar un visitante toma un toque. |
| AM-04 | Como usuario con discapacidad visual, quiero usar la app con lector de pantalla y alto contraste, para acceder a mis funciones. | Must | 5 | Los flujos principales cumplen WCAG 2.1 AA. |
| AM-05 | Como usuario, quiero recibir notificaciones push, para enterarme de aprobaciones y paquetes. | Must | 3 | Funciona en Android e iOS. |

### Épica E-09: Reportes

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-17 | Como administrador, quiero generar reportes básicos de visitantes, paquetes, novedades y accesos, para presentar informes de gestión. | Must | 8 | Exportación en CSV y PDF por rango de fechas. |

### Habilitadores de la versión 1.0 (no son historias de usuario)

EN-01 modelo multiorganización (8). EN-02 autenticación, roles y MFA (8). EN-03 auditoría de escritura (5). EN-04 cifrado (3). EN-05 infraestructura y respaldos (8). EN-06 pruebas de rendimiento (3). EN-07 consentimientos (5). EN-08 sincronización offline (13). EN-09 evidencias fotográficas (3). CUM-01 aviso de privacidad (2). CUM-02 retención y supresión (5). MET-01 analítica (5). PIL-01 puesta en marcha del piloto (3). PIL-02 plantillas de WhatsApp (2).

## 2. Versión 1.1: estabilización y Should

### Épica E-01: Plataforma base y administración

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-18 | Como administrador, quiero consultar la auditoría, para verificar cambios sensibles. | Should | 5 | Filtros por usuario, acción, fecha y sede. |
| HU-20 | Como operador de seguridad, quiero gestionar sedes de mis clientes sin compartir credenciales, para atender a varias organizaciones. | Should | 13 | Solo ve las organizaciones que le fueron delegadas (D3). Cada acción queda auditada. |

### Épica E-07: Notificaciones

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-25 | Como usuario, quiero elegir qué canales de notificación recibo, para no recibir avisos que no necesito. | Should | 3 | Al desactivar un canal no llegan notificaciones por ese canal, salvo las de seguridad. |
| HU-26 | Como administrador, quiero editar las plantillas de mensajes, para adaptarlas a mi organización. | Should | 5 | Un cambio de plantilla de WhatsApp requiere aprobación antes de usarse. |

### Épica E-10: Personas de interés

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-19 | Como administrador, quiero registrar personas de interés positivas u operativas, con alerta visible para el vigilante, para anticipar situaciones. | Should | 8 | La alerta muestra solo lo necesario para actuar. La categoría informativa queda excluida hasta la decisión D5. |

### Habilitadores de la versión 1.1

OPT-01 optimización del tiempo de registro (5). TD-01 reserva de deuda técnica y defectos del piloto (8).

## 3. Versión 2.0: integraciones y reportes avanzados

### Épica E-01: Plataforma base y administración

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-29 | Como operador con varias sedes, quiero ver indicadores consolidados, para comparar la operación. | Should | 8 | Los indicadores consolidados no muestran datos de otras organizaciones. |

### Épica E-09: Reportes

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-27 | Como administrador, quiero ver tendencias de accesos e indicadores por sede, para tomar decisiones. | Could | 8 | Genera tendencias de hasta 12 meses en 5 segundos o menos. |

### Épica E-10: Personas de interés

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-28 | Como administrador, quiero registrar personas de interés con categoría informativa, para ofrecer acompañamiento adecuado. | Should | 5 | Solo con consentimiento expreso y revisión legal (D5, CUM-03). |

### Épica E-11: Integraciones de hardware

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-21 | Como administrador, quiero que una cámara de marca piloto aporte imagen a una novedad, para complementar mi infraestructura. | Could | 13 | La imagen queda asociada al evento. Solo para la marca piloto. |
| HU-22 | Como vigilante, quiero abrir una talanquera o torniquete desde la app, para agilizar el ingreso. | Could | 13 | La apertura queda en auditoría. El comando responde en 3 segundos o menos en línea. |
| HU-23 | Como vigilante, quiero recibir y atender llamadas del citófono IP, para notificar a residentes. | Could | 8 | La llamada queda registrada. El residente puede responder desde la app. |

### Habilitadores de la versión 2.0

EN-10 componente local o edge (13). SP-05 spike de SDK de Hikvision y Hilook (3). CUM-03 revisión legal y consentimiento para datos sensibles (3).

## 4. Versión 3.0: biometría y LPR (condicionada a D1)

### Épica E-11: Integraciones de hardware

| ID | Historia | Prioridad | Pts | Criterios de aceptación clave |
| --- | --- | --- | --- | --- |
| HU-24 | Como vigilante, quiero que el sistema lea automáticamente las placas, para validar vehículos sin escribirlas. | Could | 13 | La lectura se asocia a la lista de vehículos autorizados. Requiere decisión D1. |
| HU-30 | Como vigilante, quiero verificar la identidad por biometría facial o de huella en el punto de acceso, para reforzar el control. | Could | 13 | Requiere decisión D1 y revisión legal previa (CUM-03). |

## 5. Trazabilidad

Cada historia tiene un único épica y una única versión. Las historias HU-01 a HU-30 y AM-01 a AM-05 coinciden con el Product Backlog v1.0 y el PRD v1.0 (sección 6). Las historias que no estaban en el PRD con ese número (HU-20, HU-22, HU-23, HU-25, HU-26, HU-27, HU-29, HU-30) tienen sus criterios en la sección 6 del backlog.
