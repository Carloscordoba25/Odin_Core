# Product Requirements Document (PRD) v1.0: SecureOps

## 0. Control del documento

- **Versión:** 1.0 (borrador para revisión del equipo)
- **Fuentes:** Documento de Visión del Producto v1.0, Lean Canvas v1.0, Customer Discovery Report v2.0, Insights Estratégicos.
- **Próxima revisión:** tras las entrevistas de la Fase 0 (PRD v1.1).

## 1. Resumen ejecutivo

SecureOps es una plataforma SaaS en la nube para gestionar ingresos, visitantes, vehículos, paquetería y novedades de sedes que requieren control de acceso. El MVP se organiza alrededor de un flujo central: **visita, registro con contexto, aprobación en móvil y notificación por WhatsApp**. Este flujo responde a los problemas que describieron los participantes del descubrimiento: procesos manuales, falta de trazabilidad contextual, dependencia del teléfono y ausencia de reportes.

El alcance del MVP se limita a lo que la evidencia respalda con mayor solidez. Biometría, lectura de placas e integraciones profundas con hardware quedan condicionadas a validación en entrevistas, no se incluyen por defecto.

## 2. Problema y objetivos

### 2.1 Problema

Las organizaciones gestionan visitantes, paquetería y novedades mediante llamadas, registros físicos, cámaras o gestión autónoma. Los registros carecen de contexto (observaciones, evidencias, autorizaciones), no generan reportes y no se integran con la infraestructura existente.

### 2.2 Objetivos de producto

- **OBJ-1.** Digitalizar el flujo de visitantes, paquetería y novedades en un solo sistema.
- **OBJ-2.** Registrar contexto operativo (observaciones y evidencia) en cada ingreso.
- **OBJ-3.** Operar desde el celular, con continuidad cuando no hay conexión en portería.
- **OBJ-4.** Entregar reportes básicos para la administración.

### 2.3 No objetivos del MVP

- Reemplazar el hardware existente de la sede.
- Reconocimiento facial en producción.
- Analítica avanzada o predictiva.
- Facturación y gestión comercial de clientes.

## 3. Insights de partida y nivel de confianza

Los insights del documento estratégico se usan como base, pero algunos van más allá de la evidencia. El PRD los trata así:

| Insight | Qué respalda la evidencia | Tratamiento en el PRD |
| --- | --- | --- |
| #1 El problema no es la falta de software | 3 de 4 no tienen software; los procesos son manuales o informales. | **Alta confianza.** Guía el enfoque en el proceso, no solo en la herramienta. |
| #2 Trazabilidad contextual de alto valor | 4 de 4 consideran útil o muy útil registrar observaciones. | **Alta confianza.** Es el eje del registro de ingreso (RF-03 a RF-05). Los ejemplos del insight son ilustrativos. |
| #3 WhatsApp como canal natural | 3 de 4 lo consideran importante; 1 responde “tal vez”. | **Media confianza.** Se incluye en el MVP. Falta validar disposición a pagar. |
| #4 La movilidad es factor de adopción | 3 de 4 usarían la app para aprobaciones; 1 no. | **Media confianza.** La app entra en el MVP con sus roles principales. |
| #5 Necesidad de reportes | 3 de 4 seleccionaron reportes automáticos; 1 los menciona como dificultad principal. | **Media confianza.** Reportes básicos en el MVP. |
| #6 Integración más importante que reemplazo | 2 de 4 tienen cámaras o CCTV; **solo 1 de 4** menciona integraciones como dificultad. | **Confianza baja en el alcance.** Integración con una sola marca en Fase 2, no compatibilidad multimarca en el MVP. |
| #7 Muchas funcionalidades, no todas en el MVP | Entre 9 y 10 funcionalidades marcadas por participante. | **Alta confianza.** Priorización con MoSCoW (sección 5). |
| #8 El comprador no es el usuario final | Dos respuestas indican gestión “a través de la administración”. | **Hipótesis.** Pendiente de validar (HP3). |
| #9 Biometría y placas son aspiracionales | Las cuatro las marcaron, pero la pregunta pidió funcionalidades **indispensables**, no deseables. | **Matiz.** No se puede llamar aspiracionales sin validarlo. Decisión D1. |
| #10 Oportunidad de plataforma abierta | No se midió en la encuesta. Solo hay una mención de limitación de integraciones. | **Hipótesis.** No usar como argumento comercial hasta validarla. |

## 4. Usuarios, roles y permisos

### 4.1 Roles

| Rol | Tipo | Descripción |
| --- | --- | --- |
| Administrador | Comprador y usuario | Gestiona sedes, usuarios, configuración y reportes. |
| Vigilante | Usuario operativo | Registra ingresos, salidas, novedades y paquetería en portería. |
| Residente / Empleado / Estudiante | Usuario final | Crea invitaciones, aprueba visitantes, recibe paquetes y notificaciones. |
| Visitante | Usuario ocasional | Verifica su identidad y presenta el QR o código. No requiere cuenta. |
| Operador de seguridad (Thor) | Proveedor de servicio | Gestión delegada de sedes de sus clientes (ver D3). |

### 4.2 Matriz de permisos

| Capacidad | Administrador | Vigilante | Residente / Empleado | Visitante |
| --- | --- | --- | --- | --- |
| Gestionar sedes, usuarios y roles | Sí | No | No | No |
| Registrar ingreso y salida | Sí | Sí | No | No |
| Registrar observaciones y novedades | Sí | Sí | No | No |
| Crear invitaciones | Sí | No | Sí | No |
| Aprobar visitante no programado | Sí | No | Sí | No |
| Registrar y entregar paquetes | Sí | Sí | Recibir y confirmar | No |
| Consultar alertas de personas de interés | Sí | Sí (solo alerta) | No | No |
| Ver reportes y auditoría | Sí | No | No | No |
| Presentar QR o código | No aplica | No aplica | No aplica | Sí |

## 5. Alcance del MVP (priorización MoSCoW)

### 5.1 Must (incluido en el MVP)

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
- **Fase 3 (condicionada a D1):** lectura automática de placas (LPR), biometría facial y de huella.
- **Posterior:** gestión documental, compatibilidad con las cinco marcas, analítica avanzada, módulo de comisiones por proyecto.

## 6. Historias de usuario

| ID | Historia | Prioridad | Origen |
| --- | --- | --- | --- |
| HU-01 | Como vigilante, quiero registrar el ingreso de residentes, empleados o estudiantes por QR o documento, para dejar trazabilidad del acceso. | Must | Insight 2, RF-01 y RF-02 |
| HU-02 | Como vigilante, quiero agregar observaciones estructuradas y fotos al registro, para documentar elementos que ingresan (equipos, seriales, autorizaciones). | Must | Insight 2, RF-03 y RF-04 |
| HU-03 | Como vigilante, quiero registrar la salida, para cerrar el ciclo del acceso. | Must | RF-01 |
| HU-04 | Como vigilante, quiero seguir registrando ingresos cuando no hay internet, para no detener la portería. | Must | Insight 6 y Encuesta (operación en sede), RNF-03 |
| HU-05 | Como residente, quiero crear una invitación con fecha y vigencia, para que mi visitante ingrese sin procesos manuales. | Must | Insight 4, RF-06 a RF-08 |
| HU-06 | Como visitante, quiero verificar mi identidad y recibir un QR, para ingresar sin registrarme en la portería. | Must | RF-07 y RF-08 |
| HU-07 | Como vigilante, quiero validar un QR o código temporal, para confirmar el ingreso en segundos. | Must | RF-09 |
| HU-08 | Como residente, quiero aprobar o rechazar desde el celular a un visitante no programado, para decidir sin llamadas. | Must | Insight 4, RF-10 |
| HU-09 | Como residente, quiero registrar mis vehículos, para que el vigilante los reconozca. | Must | RF-11 |
| HU-10 | Como vigilante, quiero registrar el ingreso vehicular con observaciones, para dejar trazabilidad de vehículos. | Must | RF-12 y RF-13 |
| HU-11 | Como vigilante, quiero registrar un paquete con foto y destinatario, para que el residente sea notificado. | Must | Survey (paquetería manual), RF-14 y RF-15 |
| HU-12 | Como residente, quiero confirmar la entrega de mi paquete, para tener evidencia de recepción. | Must | RF-16 |
| HU-13 | Como vigilante, quiero registrar novedades con evidencia, para documentar incidentes y eventos. | Must | Insight 2, RF-17 y RF-18 |
| HU-14 | Como administrador, quiero consultar novedades por fecha, sede y estado, para dar seguimiento. | Must | RF-17 |
| HU-15 | Como usuario, quiero recibir notificaciones por WhatsApp, SMS, correo o push, para enterarme en el canal que uso. | Must | Insight 3, RF-19 y RF-20 |
| HU-16 | Como administrador, quiero gestionar sedes, usuarios y roles, para controlar quién hace qué. | Must | RF-21 |
| HU-17 | Como administrador, quiero generar reportes básicos exportables, para presentar informes de gestión. | Must | Insight 5, RF-22 |
| HU-18 | Como administrador, quiero consultar la auditoría, para verificar cambios sensibles. | Should | RF-23 |
| HU-19 | Como administrador, quiero registrar personas de interés con alerta visible para el vigilante, para anticipar situaciones. | Should | RF-24 |
| HU-20 | Como operador de seguridad, quiero gestionar sedes de mis clientes sin compartir credenciales, para operar varias organizaciones. | Should | D3 |
| HU-21 | Como administrador, quiero que una cámara de una marca piloto aporte imagen a una novedad, para complementar la infraestructura existente. | Could (Fase 2) | Insight 6 |

## 7. Criterios de aceptación de historias clave

**HU-01 (ingreso con QR o documento)**

- Dado un residente activo, cuando el vigilante escanea su QR, entonces el sistema muestra nombre, unidad y estado en menos de 3 segundos.
- Dado un residente inactivo, cuando se intenta registrar, entonces el sistema bloquea el ingreso y muestra el motivo.
- Todo ingreso queda con vigilante, sede, fecha y hora.

**HU-05 (invitación digital)**

- Dada una invitación con fecha y vigencia, cuando el visitante no verifica su identidad, entonces no se emite el QR.
- El QR expira al vencer la vigencia y solo puede usarse la cantidad de veces definida.

**HU-07 (validación de QR)**

- Dado un QR vencido o ya usado, cuando el vigilante lo valida, entonces el sistema rechaza el ingreso y registra el intento.
- Dada una persona de interés, cuando se valida su QR, entonces aparece una alerta visible sin exponer datos sensibles.

**HU-12 (confirmación de paquete)**

- La entrega queda registrada con nombre y documento de quien recibe, fecha, hora y foto.

**HU-04 (operación sin conexión)**

- Dado un turno de 8 horas sin internet, cuando el vigilante registra ingresos, entonces se guardan localmente y se sincronizan al recuperar conexión sin pérdida de datos.
- Si hay conflicto de sincronización, el registro se marca para revisión del administrador.

## 8. Requisitos funcionales

**Ingreso y salida**

- RF-01: registrar ingreso y salida de residentes, empleados, estudiantes y visitantes en menos de 15 segundos de operación del vigilante.
- RF-02: identificar a la persona por QR, documento o búsqueda por nombre o unidad.
- RF-03: registrar observaciones de texto libre y campos estructurados opcionales (tipo de elemento, serial, autorización).
- RF-04: adjuntar hasta tres fotos como evidencia por registro.
- RF-05: guardar para cada registro el vigilante, la sede, la puerta, la fecha y la hora.

**Visitantes**

- RF-06: crear invitación con visitante, fecha, hora de inicio, vigencia y vehículo opcional.
- RF-07: verificar al visitante por código enviado por SMS o correo antes de emitir el QR.
- RF-08: generar QR firmado con expiración y código temporal alternativo de 6 dígitos.
- RF-09: validar QR en línea y en modo sin conexión (RNF-03).
- RF-10: solicitar aprobación de visitantes no programados, con notificación al residente y respuesta desde la app.

**Vehículos**

- RF-11: registrar vehículos por unidad o persona (placa, tipo, color).
- RF-12: consultar placa manualmente y registrar el ingreso vehicular con observaciones.
- RF-13: mostrar historial de ingresos por placa.

**Paquetería**

- RF-14: registrar paquete con destinatario, remitente, foto y estado.
- RF-15: enviar notificación al destinatario al registrar el paquete.
- RF-16: registrar la entrega con confirmación de quien recibe (nombre, documento y foto).

**Novedades**

- RF-17: clasificar novedades como incidente, evento u observación, con prioridad y estado (abierta o cerrada).
- RF-18: vincular cada novedad a sede, puerta, persona o vehículo.

**Notificaciones**

- RF-19: enviar notificaciones por WhatsApp, SMS, correo o push, según preferencias del usuario y tipo de evento.
- RF-20: registrar el estado de entrega de cada notificación.

**Administración y reportes**

- RF-21: gestionar organizaciones, sedes, usuarios y roles.
- RF-22: generar reportes de visitantes, paquetes, novedades y accesos por rango de fechas, exportables a CSV y PDF.
- RF-23: registrar en auditoría los cambios de roles, ediciones de registros y consultas de personas de interés.

**Personas de interés**

- RF-24: registrar personas de interés con categoría (positiva, informativa u operativa). Las alertas solo muestran lo necesario para la acción del vigilante.

## 9. Requisitos no funcionales

| ID | Categoría | Requisito | Origen |
| --- | --- | --- | --- |
| RNF-01 | Rendimiento | Respuesta menor o igual a 3 s para operaciones comunes. | Documento de Visión |
| RNF-02 | Disponibilidad | 99,9 % mensual en la nube. | Documento de Visión |
| RNF-03 | Continuidad | Operar sin internet durante al menos 8 horas con sincronización posterior. Valor propuesto, a validar en piloto. | Insight 6 y operación en portería |
| RNF-04 | Seguridad | TLS 1.2 o superior, cifrado en reposo, control de acceso por roles y MFA para administradores. | Documento de Visión |
| RNF-05 | Privacidad | Cumplimiento de la Ley 1581 de 2012 y su decreto reglamentario: aviso de privacidad, autorización para datos sensibles, minimización, retención configurable y supresión a solicitud. | Revisión legal (riesgo R6) |
| RNF-06 | Accesibilidad | WCAG 2.1 AA en la web. En la app, soporte de lector de pantalla, alto contraste y alternativas para discapacidad visual y auditiva. | Documento de Visión (personas de interés) |
| RNF-07 | Portabilidad | Web responsiva, Android e iOS. | Documento de Visión |
| RNF-08 | Escalabilidad | Arquitectura multiorganización que crezca por sedes y usuarios sin rediseño. | Documento de Visión |
| RNF-09 | Trazabilidad | Toda acción de escritura registra actor, fecha, hora y sede. | RF-23 |
| RNF-10 | Operación en sede | Componente local ligero que mantiene dispositivos de acceso operativos si cae internet. | D4 |

## 10. Integraciones

| Integración | Fase | Requisito | Dependencia |
| --- | --- | --- | --- |
| WhatsApp Business Platform (a través de un proveedor autorizado) | MVP | Plantillas aprobadas por Meta para notificaciones fuera de la ventana de 24 horas. | Aprobación de plantillas y costos por conversación. |
| SMS | MVP | Envío de códigos de verificación y notificaciones con cobertura en Colombia. | Proveedor contratado. |
| Correo transaccional | MVP | Envío de invitaciones, códigos y reportes. | Proveedor contratado. |
| Notificaciones push | MVP | Android (FCM) e iOS (APNs). | Cuentas de desarrollador. |
| Cámaras y CCTV (marca piloto) | Fase 2 | Recibir snapshot o evento de acceso y asociarlo a un registro o novedad. | SDK o API del fabricante. Piloto con Hikvision o Hilook. |
| Torniquetes, talanqueras y citofonía IP | Fase 2 | Apertura y estado desde el componente local. | Compatibilidad confirmada por modelo. |
| Lectores de placas (LPR) | Fase 3 | Lectura automática asociada a la lista de vehículos. | Decisión D1. |
| Biometría facial y de huella | Fase 3 | Verificación en el punto de acceso. | Decisión D1 y revisión legal. |
| Otras marcas (Dahua, ZKTeco, Rosslare, Suprema) | Posterior | Integración según demanda validada. | Acuerdo de integración. |

## 11. Modelo de datos (entidades principales)

- **Organización:** cliente o tenant. Agrupa sedes y configuración.
- **Sede y punto de acceso:** sede física, puertas y dispositivos asociados.
- **Unidad:** apartamento, local, oficina o área a la que pertenecen personas y vehículos.
- **Persona:** residente, empleado, estudiante, visitante o vigilante. Incluye rol y estado.
- **Usuario:** credenciales de acceso al sistema, asociadas a una persona con rol.
- **Invitación:** visitante, anfitrión, vigencia, estado de verificación y QR.
- **Vehículo:** placa, tipo, color y unidad.
- **Registro de acceso:** evento de ingreso o salida, con observaciones, evidencias, vigilante y punto de acceso.
- **Paquete:** destinatario, remitente, fotos, estado y confirmación de entrega.
- **Novedad:** tipo, prioridad, estado, evidencias y entidades relacionadas.
- **Persona de interés:** categoría, motivo de alerta y restricciones de visibilidad.
- **Notificación:** canal, destinatario, plantilla, estado de envío.
- **Evento de auditoría:** actor, acción, entidad, fecha, hora y sede.

## 12. Flujos principales

**Flujo A: visitante programado**

1. El residente crea la invitación con fecha, visitante y vigencia.
2. El sistema envía un código de verificación por SMS o correo.
3. El visitante confirma el código y el sistema emite el QR.
4. El vigilante escanea o digita el código al llegar.
5. El sistema valida la invitación y muestra alertas si existen.
6. El vigilante registra el ingreso, con observaciones y foto si corresponde.
7. El residente recibe notificación por WhatsApp.
8. El vigilante registra la salida.

**Flujo B: visitante no programado**

1. El vigilante registra al visitante y la persona que visita.
2. El sistema envía la solicitud de aprobación al residente.
3. El residente aprueba o rechaza desde la app.
4. El vigilante recibe la respuesta y registra el ingreso o lo niega.

**Flujo C: paquete**

1. El vigilante registra el paquete con foto y destinatario.
2. El sistema notifica al residente por WhatsApp.
3. El residente retira el paquete y el vigilante registra la entrega con confirmación.

**Flujo D: operación sin conexión**

1. Al iniciar turno, la app descarga invitaciones vigentes y datos de residentes.
2. Los registros se guardan localmente con marca de tiempo.
3. Al recuperar conexión, se sincronizan. Los conflictos quedan para revisión del administrador.

## 13. Métricas de éxito

| ID | Métrica | Definición | Meta propuesta | Línea base |
| --- | --- | --- | --- | --- |
| M-01 | Tiempo de registro de ingreso | Tiempo desde el escaneo hasta confirmación. | Menor o igual a 15 s | Sin medir |
| M-02 | Uso de invitaciones digitales | Ingresos de visitantes con invitación sobre el total de ingresos de visitantes. | Mayor o igual a 60 % a los 3 meses | Sin medir |
| M-03 | Novedades con contexto | Novedades con al menos una observación o evidencia. | Mayor o igual a 80 % | Sin medir |
| M-04 | Uso activo de la app | Vigilantes y administradores que usan la app al menos una vez por semana. | Mayor o igual a 70 % en sedes piloto | Sin medir |
| M-05 | Satisfacción | Calificación de administradores y vigilantes en el piloto. | Mayor o igual a 4 de 5 | 3,5 (encuesta, n = 4) |
| M-06 | Disponibilidad | Tiempo en línea mensual. | Mayor o igual a 99,9 % | No aplica |
| M-07 | Compromiso comercial | Clientes piloto que firman carta de intención de uso. | Definir con Thor | No aplica |

## 14. Dependencias, supuestos y restricciones

- **WhatsApp:** la aprobación de plantillas puede tardar y debe planificarse antes del piloto.
- **Legal:** el concepto sobre datos sensibles debe estar listo antes de capturar datos biométricos o de discapacidad (riesgo R6).
- **Thor:** el piloto depende de disponibilidad de una sede y de un administrador dispuesto a probar.
- **Hardware:** cualquier integración con cámaras o torniquetes depende de SDK o API del fabricante y de un modelo concreto.
- **Supuesto:** las invitaciones son el mecanismo principal para visitantes programados. Se validará en el piloto.
- **Restricción:** el MVP no puede depender de biometría ni de lectura de placas.

## 15. Riesgos del producto

Los riesgos generales del descubrimiento están en el Customer Discovery Report (sección 11). Estos son los riesgos propios del diseño:

- **Conflictos de sincronización offline.** Dos vigilantes registran el mismo visitante sin conexión. Mitigación: reglas de conflicto y revisión del administrador.
- **Sobrecarga de la app del vigilante.** Demasiados campos ralentizan el ingreso y afectan M-01. Mitigación: campos opcionales y plantillas de observación.
- **Dependencia de WhatsApp.** Cambios de política o de costos afectan la propuesta. Mitigación: SMS y correo como alternativa.

## 16. Decisiones pendientes

| ID | Decisión | Opciones | Recomendación | Cuándo |
| --- | --- | --- | --- | --- |
| D1 | ¿Biometría y lectura de placas entran al MVP? | Incluir; Fase 3 tras validar; excluir | Fase 3 tras las entrevistas (HP7). | Fase 0 |
| D2 | Modelo de comercialización | Licencia por sede y usuarios; por volumen de ingresos; híbrido | Probar precio con un modelo híbrido en las entrevistas. | Fase 0 |
| D3 | Rol de Thor | Cliente final; operador delegado de sus clientes; canal de venta | Definir antes de diseñar la multiorganización. Recomendación: operador delegado. | Fase 0 |
| D4 | “Cero servidores locales” | Mantener; aceptar un componente local ligero | Aceptar un componente local ligero. Actualizar la comunicación de la visión. | Fase 0 |
| D5 | Personas de interés con datos de discapacidad o salud | Incluir en MVP; Fase 2 con consentimiento; excluir | MVP con categorías positiva y operativa. Categoría informativa en Fase 2 con consentimiento expreso y revisión legal. | Antes del diseño de RF-24 |
| D6 | Tecnología móvil | Nativa; multiplataforma | Decisión técnica. Criterios: soporte de QR, cámara, modo sin conexión y accesibilidad. | Fase 0 |
| D7 | Acceso a WhatsApp | Directo con Meta; a través de proveedor | Proveedor autorizado para acelerar la aprobación. | Antes del piloto |

## 17. Plan de entregas

| Fase | Alcance | Criterio de salida |
| --- | --- | --- |
| Fase 0: validación (semanas 1 a 4) | Entrevistas, encuesta a vigilantes, universidades y empresas de seguridad, prueba de precio, concepto legal. | PRD v1.1 validado y decisiones D1 a D3 cerradas. |
| Fase 1: MVP piloto | Historias Must, en una o dos sedes de Thor. | Criterios de la sección 18. |
| Fase 2: integraciones y reportes | Piloto con cámaras de una marca, torniquetes, reportes avanzados e información de personas de interés con consentimiento. | Piloto estable durante cuatro semanas. |
| Fase 3: biometría y LPR | Solo si D1 lo aprueba. | Validación de compra y revisión legal. |

## 18. Criterios de salida del MVP

- Todas las historias Must están completadas y aceptadas.
- El flujo completo (visitante programado, no programado, paquete y novedad) se prueba durante cuatro semanas en una sede piloto.
- La operación sin conexión se prueba durante 8 horas sin pérdida de datos.
- El aviso de privacidad y las autorizaciones están publicados.
- Las plantillas de WhatsApp están aprobadas.
- Las métricas M-01 a M-04 se pueden medir desde el sistema.
- No hay defectos críticos abiertos.

## Anexo A. Trazabilidad de insights a requisitos

| Insight | Requisitos relacionados |
| --- | --- |
| #1 Proceso, no solo software | OBJ-1, HU-01, HU-13, flujos A a C |
| #2 Trazabilidad contextual | RF-03, RF-04, RF-05, HU-02, HU-13 |
| #3 WhatsApp | RF-15, RF-19, HU-15, D7 |
| #4 Movilidad | RF-10, HU-08, RNF-07 |
| #5 Reportes | RF-22, HU-17 |
| #6 Integración | Fase 2, RNF-10, D4, sección 10 |
| #7 Priorización | Sección 5 (MoSCoW) |
| #8 Comprador y usuario | Sección 4, HP3 |
| #9 Biometría y placas | D1, Fase 3 |
| #10 Plataforma abierta | Hipótesis; no se usa como argumento comercial |

## Anexo B. Glosario

- **BSP:** proveedor autorizado de WhatsApp Business Platform.
- **CCTV:** circuito cerrado de televisión.
- **LPR:** lectura automática de placas de vehículos.
- **MoSCoW:** método de priorización: Must, Should, Could, Won't.
- **Offline / sin conexión:** capacidad de operar localmente y sincronizar después.
- **Tenant:** organización cliente aislada dentro de la plataforma.
- **QR firmado:** código QR con token verificable y vigencia limitada.
