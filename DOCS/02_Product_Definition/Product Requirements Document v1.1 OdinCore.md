# Product Requirements Document (PRD) v1.1: OdinCore

Preparado por Claude · Diciembre de 2026 · Basado en el PRD v1.0, el Customer Discovery Report v2.0 y los Insights Estratégicos

## 0. Control del documento

- **Versión:** 1.1 (borrador para revisión del equipo)
- **Fuentes:** Documento de Visión del Producto v1.0, Lean Canvas v1.0, Customer Discovery Report v2.0, Insights Estratégicos, PRD v1.0.
- **Próxima revisión:** tras las entrevistas de la Fase 0 (PRD v1.2).

### Cambios respecto de la versión 1.0

- **Nuevo módulo de sitio público** (secciones 2.2, 4, 5, 6, 8, 9, 10, 11, 12 y 13): página de presentación antes del inicio de sesión, con secciones por tipo de organización y formulario para solicitar una demo.
- **Nuevos requisitos:** RF-25 a RF-28 y RNF-11 y RNF-12.
- **Nuevas historias:** HU-31 a HU-33.
- **Nuevas métricas:** M-08 y M-09.
- **Nuevas decisiones:** D8 (contenido comercial) y D9 (gestión de solicitudes de demo).
- **Plan de entregas:** el sitio público entra en la Fase 1 (MVP piloto).

## 1. Resumen ejecutivo

OdinCore es una plataforma SaaS en la nube para gestionar ingresos, visitantes, vehículos, paquetería y novedades de sedes que requieren control de acceso. El MVP se organiza alrededor de un flujo central: **visita, registro con contexto, aprobación en móvil y notificación por WhatsApp**.

La versión 1.1 agrega un **sitio público** que presenta el producto a conjuntos residenciales, empresas y universidades, y permite solicitar una demo. Es el punto de entrada comercial de la plataforma, por lo que entra en el MVP.

Biometría, lectura de placas e integraciones profundas con hardware quedan condicionadas a validación en entrevistas.

## 2. Problema y objetivos

### 2.1 Problema

Las organizaciones gestionan visitantes, paquetería y novedades mediante llamadas, registros físicos, cámaras o gestión autónoma. Los registros carecen de contexto, no generan reportes y no se integran con la infraestructura existente. Además, las organizaciones interesadas no tienen un punto claro donde conocer la solución y solicitar una demostración.

### 2.2 Objetivos de producto

- **OBJ-1.** Digitalizar el flujo de visitantes, paquetería y novedades en un solo sistema.
- **OBJ-2.** Registrar contexto operativo (observaciones y evidencia) en cada ingreso.
- **OBJ-3.** Operar desde el celular, con continuidad cuando no hay conexión en portería.
- **OBJ-4.** Entregar reportes básicos para la administración.
- **OBJ-5.** Presentar el producto por tipo de organización y captar solicitudes de demo desde un sitio público.

### 2.3 No objetivos del MVP

- Reemplazar el hardware existente de la sede.
- Reconocimiento facial en producción.
- Analítica avanzada o predictiva.
- Facturación, pasarela de pagos y catálogo de planes en línea (el modelo comercial está en validación, D2).

## 3. Insights de partida y nivel de confianza

| Insight | Qué respalda la evidencia | Tratamiento en el PRD |
| --- | --- | --- |
| #1 El problema no es la falta de software | 3 de 4 no tienen software; los procesos son manuales o informales. | **Alta confianza.** Guía el enfoque en el proceso, no solo en la herramienta. |
| #2 Trazabilidad contextual de alto valor | 4 de 4 consideran útil o muy útil registrar observaciones. | **Alta confianza.** Eje del registro de ingreso (RF-03 a RF-05). Los ejemplos del insight son ilustrativos. |
| #3 WhatsApp como canal natural | 3 de 4 lo consideran importante; 1 responde “tal vez”. | **Media confianza.** Se incluye en el MVP. Falta validar disposición a pagar. |
| #4 La movilidad es factor de adopción | 3 de 4 usarían la app para aprobaciones; 1 no. | **Media confianza.** La app entra en el MVP con sus roles principales. |
| #5 Necesidad de reportes | 3 de 4 seleccionaron reportes automáticos; 1 los menciona como dificultad principal. | **Media confianza.** Reportes básicos en el MVP. |
| #6 Integración más importante que reemplazo | 2 de 4 tienen cámaras o CCTV; solo 1 de 4 menciona integraciones como dificultad. | **Confianza baja en el alcance.** Integración con una sola marca en Fase 2. |
| #7 Muchas funcionalidades, no todas en el MVP | Entre 9 y 10 funcionalidades marcadas por participante. | **Alta confianza.** Priorización con MoSCoW (sección 5). |
| #8 El comprador no es el usuario final | Dos respuestas indican gestión “a través de la administración”. | **Hipótesis.** Pendiente de validar (HP3). |
| #9 Biometría y placas son aspiracionales | Las cuatro las marcaron como indispensables. | **Matiz.** No se puede llamar aspiracionales sin validarlo. Decisión D1. |
| #10 Oportunidad de plataforma abierta | No se midió en la encuesta. | **Hipótesis.** No usar como argumento comercial hasta validarla. |

## 4. Usuarios, roles y permisos

### 4.1 Roles

| Rol | Tipo | Descripción |
| --- | --- | --- |
| Administrador | Comprador y usuario | Gestiona sedes, usuarios, configuración y reportes. |
| Vigilante | Usuario operativo | Registra ingresos, salidas, novedades y paquetería en portería. |
| Residente / Empleado / Estudiante | Usuario final | Crea invitaciones, aprueba visitantes, recibe paquetes y notificaciones. |
| Visitante | Usuario ocasional | Verifica su identidad y presenta el QR. No requiere cuenta. |
| Prospecto | Usuario potencial | Visita el sitio público y solicita una demo. No requiere cuenta. |
| Operador de seguridad | Proveedor de servicio | Gestión delegada de sedes de sus clientes (ver D3). |

### 4.2 Matriz de permisos

| Capacidad | Administrador | Vigilante | Residente / Empleado | Visitante | Prospecto |
| --- | --- | --- | --- | --- | --- |
| Gestionar sedes, usuarios y roles | Sí | No | No | No | No |
| Registrar ingreso y salida | Sí | Sí | No | No | No |
| Registrar observaciones y novedades | Sí | Sí | No | No | No |
| Crear invitaciones | Sí | No | Sí | No | No |
| Aprobar visitante no programado | Sí | No | Sí | No | No |
| Registrar y entregar paquetes | Sí | Sí | Recibir y confirmar | No | No |
| Consultar alertas de personas de interés | Sí | Sí (solo alerta) | No | No | No |
| Ver reportes y auditoría | Sí | No | No | No | No |
| Presentar QR o código | No aplica | No aplica | No aplica | Sí | No aplica |
| Ver sitio público y solicitar demo | Sí | Sí | Sí | Sí | Sí |

## 5. Alcance del MVP (priorización MoSCoW)

### 5.1 Must (incluido en el MVP)

- **Sitio público:** presentación del producto, secciones por tipo de organización, solicitud de demo, aviso de privacidad y acceso al inicio de sesión web.
- **Ingreso y salida:** registro con observaciones estructuradas y evidencia fotográfica, funcionamiento sin conexión.
- **Visitantes:** invitación digital, verificación por SMS o correo, QR con vigencia, aprobación remota.
- **Vehículos:** registro por unidad, consulta por placa manual, historial.
- **Paquetería:** registro con foto, notificación, entrega con confirmación.
- **Novedades:** incidentes, eventos y observaciones con evidencia y estado.
- **Notificaciones:** WhatsApp (plantillas aprobadas), SMS, correo y push.
- **Aplicación móvil:** para vigilante, administrador y residente.
- **Administración:** sedes, usuarios, roles, reportes básicos exportables y auditoría.

### 5.2 Should

- Personas de interés con categorías positiva y operativa (la categoría informativa queda condicionada a D5).
- Preferencias de notificación por usuario.
- Plantillas de mensajes configurables por el administrador.

### 5.3 Could y Won't (fuera del MVP)

- **Fase 2:** integración piloto con cámaras de una marca, torniquetes y citofonía; reportes avanzados.
- **Fase 3 (condicionada a D1):** lectura automática de placas, biometría facial y de huella.
- **Posterior:** gestión documental, compatibilidad con las cinco marcas, analítica avanzada, módulo de comisiones por proyecto, catálogo de planes en línea.

## 6. Historias de usuario

| ID | Historia | Prioridad | Origen |
| --- | --- | --- | --- |
| HU-01 | Como vigilante, quiero registrar el ingreso de residentes, empleados o estudiantes por QR o documento, para dejar trazabilidad del acceso. | Must | Insight 2, RF-01 y RF-02 |
| HU-02 | Como vigilante, quiero agregar observaciones estructuradas y fotos al registro, para documentar elementos que ingresan. | Must | Insight 2, RF-03 y RF-04 |
| HU-03 | Como vigilante, quiero registrar la salida, para cerrar el ciclo del acceso. | Must | RF-01 |
| HU-04 | Como vigilante, quiero seguir registrando ingresos sin internet, para no detener la portería. | Must | Insight 6, RNF-03 |
| HU-05 | Como residente, quiero crear una invitación con fecha y vigencia, para que mi visitante ingrese sin procesos manuales. | Must | Insight 4, RF-06 a RF-08 |
| HU-06 | Como visitante, quiero verificar mi identidad y recibir un QR, para ingresar sin registrarme en la portería. | Must | RF-07 y RF-08 |
| HU-07 | Como vigilante, quiero validar un QR o código temporal, para confirmar el ingreso en segundos. | Must | RF-09 |
| HU-08 | Como residente, quiero aprobar o rechazar desde el celular a un visitante no programado. | Must | Insight 4, RF-10 |
| HU-09 | Como residente, quiero registrar mis vehículos, para que el vigilante los reconozca. | Must | RF-11 |
| HU-10 | Como vigilante, quiero registrar el ingreso vehicular con observaciones, para tener trazabilidad de vehículos. | Must | RF-12 y RF-13 |
| HU-11 | Como vigilante, quiero registrar un paquete con foto y destinatario, para que el residente sea notificado. | Must | RF-14 y RF-15 |
| HU-12 | Como residente, quiero confirmar la entrega de mi paquete, para tener evidencia de recepción. | Must | RF-16 |
| HU-13 | Como vigilante, quiero registrar novedades con evidencia, para documentar incidentes y eventos. | Must | Insight 2, RF-17 y RF-18 |
| HU-14 | Como administrador, quiero consultar novedades por fecha, sede y estado. | Must | RF-17 |
| HU-15 | Como usuario, quiero recibir notificaciones por WhatsApp, SMS, correo o push. | Must | Insight 3, RF-19 y RF-20 |
| HU-16 | Como administrador, quiero gestionar sedes, usuarios y roles, para controlar quién hace qué. | Must | RF-21 |
| HU-17 | Como administrador, quiero generar reportes básicos exportables, para presentar informes de gestión. | Must | Insight 5, RF-22 |
| HU-18 | Como administrador, quiero consultar la auditoría, para verificar cambios sensibles. | Should | RF-23 |
| HU-19 | Como administrador, quiero registrar personas de interés con alerta visible para el vigilante. | Should | RF-24 |
| HU-20 | Como operador de seguridad, quiero gestionar sedes de mis clientes sin compartir credenciales. | Should | D3 |
| HU-21 | Como administrador, quiero que una cámara de una marca piloto aporte imagen a una novedad. | Could (Fase 2) | Insight 6 |
| **HU-31** | **Como prospecto, quiero conocer cómo funciona OdinCore para mi tipo de organización, para decidir si solicito una demo.** | **Must** | **Sitio público, RF-27** |
| **HU-32** | **Como prospecto, quiero solicitar una demo con un formulario corto, para que el equipo comercial me contacte.** | **Must** | **RF-25, RF-26, RF-28** |
| **HU-33** | **Como administrador u operador, quiero iniciar sesión desde el sitio público, para acceder a mi organización.** | **Must** | **Sitio público, EN-02** |

### 6.1 Criterios de aceptación de historias clave

**HU-32 (solicitud de demo)**

- Dado un formulario con campos obligatorios vacíos o con correo inválido, cuando el prospecto envía, entonces el sistema muestra el error junto al campo y no envía la solicitud.
- Dada una solicitud válida sin la autorización del tratamiento de datos, cuando el prospecto envía, entonces el sistema no la registra.
- Dada una solicitud válida, cuando se confirma, entonces el prospecto ve el mensaje de confirmación y el equipo comercial recibe la notificación interna.

**HU-31 (contenido por tipo de organización)**

- Dado un prospecto que elige un tipo de organización, cuando la página cambia de sección, entonces el vocabulario (anfitrión, agrupación, correspondencia) corresponde a ese tipo.
- La página no muestra precios, cifras de clientes ni testimonios no verificados.

## 7. Criterios de aceptación de la versión

El sitio público debe estar publicado, con el formulario probado y el aviso de privacidad vigente, antes de cerrar la Fase 1.

## 8. Requisitos funcionales

**Ingreso y salida**

- RF-01: registrar ingreso y salida en menos de 15 segundos de operación del vigilante.
- RF-02: identificar a la persona por QR, documento o búsqueda por nombre o unidad.
- RF-03: registrar observaciones de texto libre y campos estructurados opcionales.
- RF-04: adjuntar hasta tres fotos como evidencia por registro.
- RF-05: guardar para cada registro el vigilante, la sede, la puerta, la fecha y la hora.

**Visitantes**

- RF-06: crear invitación con visitante, fecha, hora de inicio, vigencia y vehículo opcional.
- RF-07: verificar al visitante por código enviado por SMS o correo antes de emitir el QR.
- RF-08: generar QR firmado con expiración y código temporal alternativo de 6 dígitos.
- RF-09: validar QR en línea y sin conexión (RNF-03).
- RF-10: solicitar aprobación de visitantes no programados desde la app.

**Vehículos**

- RF-11: registrar vehículos por unidad o persona.
- RF-12: consultar placa manualmente y registrar el ingreso vehicular con observaciones.
- RF-13: mostrar historial de ingresos por placa.

**Paquetería**

- RF-14: registrar paquete con destinatario, remitente, foto y estado.
- RF-15: notificar al destinatario al registrar el paquete.
- RF-16: registrar la entrega con confirmación de quien recibe.

**Novedades**

- RF-17: clasificar novedades como incidente, evento u observación, con prioridad y estado.
- RF-18: vincular cada novedad a sede, puerta, persona o vehículo.

**Notificaciones**

- RF-19: enviar notificaciones por WhatsApp, SMS, correo o push, según preferencias y tipo de evento.
- RF-20: registrar el estado de entrega de cada notificación.

**Administración y reportes**

- RF-21: gestionar organizaciones, sedes, usuarios y roles.
- RF-22: generar reportes exportables a CSV y PDF por rango de fechas.
- RF-23: registrar en auditoría los cambios de roles, ediciones de registros y consultas de personas de interés.

**Personas de interés**

- RF-24: registrar personas de interés con categoría. Las alertas solo muestran lo necesario para la acción del vigilante.

**Sitio público (nuevo en v1.1)**

- **RF-25: formulario de solicitud de demo.** Campos obligatorios: nombre, organización, tipo de organización, rango de ingresos diarios de personas, correo y autorización del tratamiento de datos. Campo opcional: teléfono. Validación en el campo y en el envío.
- **RF-26: notificación interna.** Cada solicitud válida se registra y notifica al equipo comercial. El prospecto recibe confirmación en pantalla y por correo.
- **RF-27: contenido configurable.** El sitio presenta secciones por tipo de organización con las etiquetas configurables del bloque de identidad. Los textos y las secciones pueden actualizarse sin una nueva versión de la plataforma.
- **RF-28: consentimiento registrado.** Cada solicitud guarda la autorización, la fecha, la versión del aviso de privacidad aceptada y el canal de origen.

## 9. Requisitos no funcionales

| ID | Categoría | Requisito | Origen |
| --- | --- | --- | --- |
| RNF-01 | Rendimiento | Respuesta menor o igual a 3 s para operaciones comunes. | Documento de Visión |
| RNF-02 | Disponibilidad | 99,9 % mensual en la nube. | Documento de Visión |
| RNF-03 | Continuidad | Operar sin internet durante al menos 8 horas con sincronización posterior. Valor propuesto, a validar en piloto. | Insight 6 |
| RNF-04 | Seguridad | TLS 1.2 o superior, cifrado en reposo, control de acceso por roles y MFA para administradores. | Documento de Visión |
| RNF-05 | Privacidad | Cumplimiento de la Ley 1581 de 2012 y su decreto reglamentario: aviso de privacidad, autorización, minimización, retención configurable y supresión a solicitud. | Revisión legal (R6) |
| RNF-06 | Accesibilidad | WCAG 2.1 AA en la web y la app. Soporte de lector de pantalla y alto contraste. | Documento de Visión |
| RNF-07 | Portabilidad | Web responsiva, Android e iOS. | Documento de Visión |
| RNF-08 | Escalabilidad | Arquitectura multiorganización que crezca sin rediseño. | Documento de Visión |
| RNF-09 | Trazabilidad | Toda acción de escritura registra actor, fecha, hora y sede. | RF-23 |
| RNF-10 | Operación en sede | Componente local ligero que mantiene los dispositivos operativos si cae internet. | D4 |
| **RNF-11** | **Accesibilidad del sitio público** | **WCAG 2.1 AA, navegación completa por teclado y textos alternativos en imágenes.** | **Sitio público** |
| **RNF-12** | **Rendimiento del sitio público** | **Carga inicial menor o igual a 3 s en una conexión móvil estándar. Valor propuesto.** | **Sitio público** |

## 10. Integraciones

| Integración | Fase | Requisito | Dependencia |
| --- | --- | --- | --- |
| WhatsApp Business Platform (proveedor autorizado) | MVP | Plantillas aprobadas por Meta. | Aprobación de plantillas y costos. |
| SMS | MVP | Códigos de verificación y notificaciones. | Proveedor contratado. |
| Correo transaccional | MVP | Invitaciones, códigos, reportes y confirmaciones de demo. | Proveedor contratado. |
| Notificaciones push | MVP | Android e iOS. | Cuentas de desarrollador. |
| **Gestión de solicitudes de demo** | **MVP** | **Registro y seguimiento de solicitudes del sitio público.** | **D9.** |
| Cámaras y CCTV (marca piloto) | Fase 2 | Asociar imagen a un evento. | SDK o API del fabricante. |
| Torniquetes, talanqueras y citofonía IP | Fase 2 | Apertura y estado desde el componente local. | Compatibilidad por modelo. |
| Lectores de placas (LPR) | Fase 3 | Lectura automática. | Decisión D1. |
| Biometría facial y de huella | Fase 3 | Verificación en el punto de acceso. | D1 y revisión legal. |
| Otras marcas | Posterior | Integración según demanda validada. | Acuerdo de integración. |

## 11. Modelo de datos (entidades principales)

- **Organización, Sede, Punto de acceso, Unidad, Persona, Usuario:** definidas en la versión 1.0.
- **Invitación, Vehículo, Registro de acceso, Paquete, Novedad, Persona de interés, Notificación, Evento de auditoría:** definidas en la versión 1.0.
- **Solicitud de demo (nueva):** nombre, organización, tipo de organización, rango de ingresos diarios, correo, teléfono opcional, consentimiento, versión del aviso, fecha, canal de origen y estado de seguimiento (Nueva, En contacto, Demo agendada, Cerrada).

## 12. Flujos principales

**Flujo A: visitante programado.** El residente crea la invitación. El visitante verifica su identidad y recibe el QR. El vigilante lo valida, registra el ingreso y el residente recibe la notificación. Al salir, se registra la salida.

**Flujo B: visitante no programado.** El vigilante registra al visitante. El residente aprueba o rechaza desde la app. El ingreso queda registrado con la decisión.

**Flujo C: paquete.** El vigilante registra el paquete con foto. El residente es notificado y, al retirarlo, se registra la entrega con confirmación.

**Flujo D: operación sin conexión.** Los registros se guardan localmente y se sincronizan al recuperar la conexión. Los conflictos quedan para revisión del administrador.

**Flujo E: solicitud de demo (nuevo).** El prospecto visita el sitio, elige su tipo de organización, completa el formulario y acepta el tratamiento de datos. La solicitud se registra, se confirma al prospecto y se notifica al equipo comercial. El equipo hace seguimiento hasta agendar la demo.

**Flujo F: acceso desde el sitio (nuevo).** El administrador o el operador usa el enlace “Iniciar sesión” del sitio, se autentica y accede a su organización.

## 13. Métricas de éxito

| ID | Métrica | Definición | Meta propuesta | Línea base |
| --- | --- | --- | --- | --- |
| M-01 | Tiempo de registro de ingreso | Desde el escaneo hasta la confirmación. | Menor o igual a 15 s | Sin medir |
| M-02 | Uso de invitaciones digitales | Ingresos de visitantes con invitación sobre el total de visitantes. | Mayor o igual a 60 % a los 3 meses | Sin medir |
| M-03 | Novedades con contexto | Novedades con al menos una observación o evidencia. | Mayor o igual a 80 % | Sin medir |
| M-04 | Uso activo de la app | Vigilantes y administradores que usan la app al menos una vez por semana. | Mayor o igual a 70 % en sedes piloto | Sin medir |
| M-05 | Satisfacción | Calificación de administradores y vigilantes en el piloto. | Mayor o igual a 4 de 5 | 3,5 (encuesta, n = 4) |
| M-06 | Disponibilidad | Tiempo en línea mensual. | Mayor o igual a 99,9 % | No aplica |
| M-07 | Compromiso comercial | Clientes piloto que firman carta de intención. | Definir con Thor | No aplica |
| **M-08** | **Solicitudes de demo** | **Solicitudes válidas recibidas por mes desde el sitio.** | **Definir tras el primer trimestre** | **Sin medir** |
| **M-09** | **Conversión a demo** | **Solicitudes que llegan a demo agendada sobre el total de solicitudes.** | **Definir tras el primer trimestre** | **Sin medir** |

## 14. Dependencias, supuestos y restricciones

- **WhatsApp:** la aprobación de plantillas puede tardar y debe planificarse antes del piloto.
- **Legal:** el concepto sobre datos sensibles y el texto del aviso de privacidad deben estar listos antes de publicar el formulario (CUM-01).
- **Comercial:** los textos del sitio, incluido el tiempo de respuesta prometido, deben confirmarse con el líder comercial antes de publicarse.
- **Diseño:** el sitio público se diseña con el bloque 7 de Stitch, con la paleta, el isotipo y el logo aprobados.
- **Supuesto:** las invitaciones son el mecanismo principal para visitantes programados. Se validará en el piloto.
- **Restricción:** el MVP no puede depender de biometría ni de lectura de placas.
- **Restricción:** el sitio público no muestra precios ni planes hasta cerrar D2.

## 15. Riesgos del producto

Los riesgos generales están en el Customer Discovery Report (sección 11). Riesgos propios del diseño:

- **Conflictos de sincronización offline.** Mitigación: reglas de conflicto y revisión del administrador.
- **Sobrecarga de la app del vigilante.** Mitigación: campos opcionales y plantillas de observación.
- **Dependencia de WhatsApp.** Mitigación: SMS y correo como alternativa.
- **Promesas comerciales no verificadas en el sitio.** Mitigación: no publicar cifras, precios ni testimonios sin respaldo (D8).
- **Solicitudes de demo sin seguimiento.** Mitigación: estados de seguimiento y notificación interna (D9).

## 16. Decisiones pendientes

| ID | Decisión | Opciones | Recomendación | Cuándo |
| --- | --- | --- | --- | --- |
| D1 | ¿Biometría y lectura de placas entran al MVP? | Incluir; Fase 3 tras validar; excluir | Fase 3 tras las entrevistas (HP7). | Fase 0 |
| D2 | Modelo de comercialización | Licencia por sede y usuarios; por volumen de ingresos; híbrido | Probar precio con un modelo híbrido. | Fase 0 |
| D3 | Rol de Thor | Cliente final; operador delegado; canal de venta | Operador delegado. | Fase 0 |
| D4 | “Cero servidores locales” | Mantener; aceptar un componente local ligero | Aceptar un componente local ligero. | Fase 0 |
| D5 | Personas de interés con datos de discapacidad o salud | Incluir en MVP; Fase 2 con consentimiento; excluir | MVP con categorías positiva y operativa. | Antes de RF-24 |
| D6 | Tecnología móvil | Nativa; multiplataforma | Decisión técnica con criterios de offline y accesibilidad. | Fase 0 |
| D7 | Acceso a WhatsApp | Directo con Meta; proveedor autorizado | Proveedor autorizado. | Antes del piloto |
| **D8** | **Contenido comercial del sitio público** | **Mostrar precios; ocultar precios hasta cerrar D2; mostrar planes genéricos** | **Ocultar precios hasta cerrar D2. Dejar testimonios como pendientes. Confirmar el tiempo de respuesta prometido con el líder comercial.** | **Antes de publicar** |
| **D9** | **Gestión de solicitudes de demo** | **Herramienta externa de gestión comercial; registro propio en la plataforma; hoja de seguimiento temporal** | **Herramienta externa simple durante el piloto. Migrar a registro propio si el volumen lo justifica.** | **Fase 0** |

## 17. Plan de entregas

| Fase | Alcance | Criterio de salida |
| --- | --- | --- |
| Fase 0: validación (semanas 1 a 4) | Entrevistas, encuesta complementaria, prueba de precio, concepto legal, textos del sitio. | PRD v1.2 validado y decisiones D1 a D3, D8 y D9 cerradas. |
| Fase 1: MVP piloto | Historias Must, incluido el **sitio público**, en una o dos sedes del piloto. | Criterios de la sección 18. |
| Fase 2: integraciones y reportes | Piloto con cámaras de una marca, torniquetes, reportes avanzados y personas de interés con consentimiento. | Piloto estable durante cuatro semanas. |
| Fase 3: biometría y LPR | Solo si D1 lo aprueba. | Validación de compra y revisión legal. |

## 18. Criterios de salida del MVP

- Todas las historias Must están completadas y aceptadas, incluidas HU-31 a HU-33.
- El flujo completo (visitante programado, no programado, paquete y novedad) se prueba durante cuatro semanas en una sede piloto.
- La operación sin conexión se prueba durante 8 horas sin pérdida de datos.
- El sitio público está publicado, con el formulario de demo probado de extremo a extremo.
- El aviso de privacidad y las autorizaciones están publicados y vigentes.
- Las plantillas de WhatsApp están aprobadas.
- Las métricas M-01 a M-04 y M-08 se pueden medir desde el sistema.
- No hay defectos críticos abiertos.

## Anexo A. Trazabilidad de insights y decisiones a requisitos

| Insight o decisión | Requisitos relacionados |
| --- | --- |
| #1 Proceso, no solo software | OBJ-1, HU-01, HU-13, flujos A a C |
| #2 Trazabilidad contextual | RF-03, RF-04, RF-05, HU-02, HU-13 |
| #3 WhatsApp | RF-15, RF-19, HU-15, D7 |
| #4 Movilidad | RF-10, HU-08, RNF-07 |
| #5 Reportes | RF-22, HU-17 |
| #6 Integración | Fase 2, RNF-10, D4 |
| #7 Priorización | Sección 5 (MoSCoW) |
| #8 Comprador y usuario | Sección 4, HP3 |
| #9 Biometría y placas | D1, Fase 3 |
| #10 Plataforma abierta | Hipótesis; no se usa como argumento comercial |
| Presentación comercial por tipo de organización (nuevo) | OBJ-5, RF-27, HU-31 |
| Captación de demos (nuevo) | RF-25, RF-26, RF-28, HU-32, D9 |

## Anexo B. Historial de cambios

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 1.0 | Diciembre de 2026 | Creación del PRD a partir de los insights y el Customer Discovery Report. |
| 1.1 | Diciembre de 2026 | Incorporación del sitio público: OBJ-5, rol Prospecto, RF-25 a RF-28, RNF-11 y RNF-12, HU-31 a HU-33, integración de gestión de demos, M-08 y M-09, D8 y D9, Flujos E y F, y actualización del plan de entregas y los criterios de salida. |
