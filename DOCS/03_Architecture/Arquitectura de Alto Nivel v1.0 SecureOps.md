# Arquitectura de Alto Nivel v1.0: SecureOps

Preparado por Claude · Diciembre de 2026 · Basado en el PRD v1.0, el Product Backlog v1.0 y la base de arquitectura v1.0

## 0. Control del documento

- **Versión:** 1.0 (borrador para revisión del equipo)
- **Fuentes:** PRD v1.0, Product Backlog v1.0, Documento de Visión v1.0, Customer Discovery Report v2.0.
- **Alcance:** arquitectura desde la perspectiva de producto y negocio. Las tecnologías aparecen únicamente en la sección 14, como candidatas.
- **Próxima revisión:** al cerrar las decisiones D3, D4 y D6 (fin de Sprint 0).

## 1. Propósito y alcance

Este documento describe cómo está organizada SecureOps para soportar los requisitos del PRD y las historias del backlog. Define las partes principales del sistema, quién interactúa con cada una, cómo fluye la información en los procesos clave y qué decisiones deben tomarse antes de construirlo.

No incluye diseño detallado, modelos de clases, esquemas de base de datos ni código. Tampoco define tecnologías de implementación, salvo en la sección 14.

## 2. Impulsores de arquitectura

La arquitectura responde a los siguientes impulsores de negocio, tomados del descubrimiento y del Documento de Visión:

- **Costo y tiempo de implementación bajos.** Las organizaciones no quieren instalar servidores ni depender de personal técnico especializado.
- **Continuidad de la operación.** La portería no puede detenerse cuando falla internet.
- **Coexistencia con infraestructura existente.** Muchos clientes ya tienen cámaras, torniquetes o marcas específicas.
- **Crecimiento sin rediseño.** Nuevas sedes, organizaciones y módulos deben sumarse sin reconstruir la plataforma.
- **Trazabilidad y confianza.** Cada acceso, novedad y consulta sensible debe quedar registrada.
- **Protección de datos personales.** La plataforma maneja datos de residentes, visitantes y, en fases posteriores, datos sensibles.

## 3. Principios arquitectónicos

- **Nube primero.** La plataforma funciona en la nube. Solo se instala en la sede un componente mínimo cuando la operación lo exige.
- **Modularidad por dominio.** Visitantes, vehículos, paquetería, novedades y reportes son dominios independientes que se pueden evolucionar por separado.
- **Multiorganización desde el inicio.** Cada cliente, sede y usuario pertenece a una organización. Los datos de una organización nunca se mezclan con los de otra.
- **Integración sin reemplazo.** SecureOps se conecta con el hardware y los canales que el cliente ya usa.
- **Trazabilidad por diseño.** Toda acción de escritura queda registrada con actor, fecha, hora y sede.
- **Privacidad por diseño.** Se recolecta solo lo necesario, con autorización y con acceso restringido a datos sensibles.
- **Operación resiliente.** Cuando una dependencia falla, el proceso de ingreso sigue funcionando en su versión más simple.

## 4. Actores y canales de acceso

| Actor | Canal principal | Qué hace en la plataforma | Nota |
| --- | --- | --- | --- |
| Administrador | Web | Configura sedes, usuarios, roles, reportes y auditoría. | Autenticación reforzada (MFA). |
| Vigilante | Aplicación móvil | Registra ingresos, salidas, novedades y paquetes. Valida QR. | Debe funcionar sin conexión en portería. |
| Residente, empleado o estudiante | Aplicación móvil | Crea invitaciones, aprueba visitantes, recibe paquetes y notificaciones. | También puede usar la web en fases posteriores. |
| Visitante | Enlace web sin instalación | Verifica su identidad y recibe su QR o código. | No requiere cuenta. |
| Operador de seguridad (Thor) | Web | Gestiona sedes de sus clientes con acceso delegado. | Depende de la decisión D3. |
| Sistemas externos | Canales de integración | Cámaras, torniquetes, WhatsApp, SMS y correo. | Ver sección 9. |

## 5. Vista de contexto

```text
   Administrador        Vigilante        Residente / Empleado       Visitante
        |                  |                    |                       |
     [Web]            [App móvil]          [App móvil]           [Enlace web]
        |                  |                    |                       |
        +------------------+--------------------+-----------------------+
                                     |
                        +---------------------------+
                        |        SecureOps          |
                        |  (plataforma en la nube)  |
                        +---------------------------+
                           |          |          |
              +------------+   +------+-----+   +-+-----------------+
              | Canales de |   | Componente |   | Sistemas de sede  |
              | mensajería |   | local      |   | (cámaras, torniq.)|
              | WhatsApp,  |   | (opcional) |   +-------------------+
              | SMS, correo|   +------------+
              +------------+
```

La plataforma central concentra la lógica del negocio. El componente local es opcional y se decide según la decisión D4. Los canales de mensajería son externos y tienen respaldos entre sí.

## 6. Dominios de negocio

La plataforma se divide en dominios. Cada uno tiene una responsabilidad clara y puede evolucionar sin afectar a los demás.

| Dominio | Responsabilidad | Historias principales | Versión |
| --- | --- | --- | --- |
| Identidad y acceso | Autenticación, roles y permisos por organización y sede. | HU-16 | v1.0 |
| Organizaciones y sedes | Estructura de clientes, sedes, puertas y unidades. | HU-16, HU-29 | v1.0 y v2.0 |
| Visitantes | Invitaciones, verificación, QR, aprobación remota y validación. | HU-05 a HU-08 | v1.0 |
| Ingreso y salida | Registro de accesos con contexto y evidencia. | HU-01 a HU-04 | v1.0 |
| Vehículos | Registro de vehículos, ingresos vehiculares e historial por placa. | HU-09, HU-10 | v1.0 |
| Paquetería | Recepción, notificación y confirmación de entrega. | HU-11, HU-12 | v1.0 |
| Novedades | Incidentes, eventos y observaciones con seguimiento. | HU-13, HU-14 | v1.0 |
| Notificaciones | Envío por el canal adecuado y registro de entrega. | HU-15, HU-25, HU-26 | v1.0 y v1.1 |
| Personas de interés | Registro y alertas por categoría, con acceso restringido. | HU-19, HU-28 | v1.1 y v2.0 |
| Reportes | Indicadores operativos y exportación. | HU-17, HU-27 | v1.0 y v2.0 |
| Auditoría | Registro inmutable de acciones y consultas sensibles. | HU-18 | v1.0 y v1.1 |
| Integraciones de hardware | Conexión con cámaras, torniquetes, citofonía, LPR y biometría. | HU-21 a HU-24, HU-30 | v2.0 y v3.0 |

## 7. Flujos clave de extremo a extremo

**Flujo 1: visitante programado.** El residente crea la invitación. La plataforma verifica al visitante por SMS o correo y emite su QR. En portería, el vigilante valida el QR. La plataforma registra el ingreso, consulta si hay alertas asociadas y notifica al residente por WhatsApp. Si el canal falla, la notificación se reenvía por SMS o correo.

**Flujo 2: visitante no programado.** El vigilante registra al visitante. La plataforma envía la solicitud de aprobación al residente. La respuesta llega a la app del vigilante. El ingreso queda registrado con la decisión.

**Flujo 3: paquete.** El vigilante registra el paquete con foto. El residente recibe la notificación. Al retirarlo, se registra la entrega con confirmación de quien recibe.

**Flujo 4: operación sin conexión.** Al iniciar turno, la app recibe las invitaciones vigentes y los datos necesarios. Durante la pérdida de conexión, los registros se guardan localmente. Al recuperarla, se sincronizan. Los conflictos se envían al administrador para revisión.

**Flujo 5: acceso con hardware (fase 2).** El evento de un dispositivo llega a través del componente local o del canal de integración. La plataforma lo asocia a un registro de acceso o a una novedad, y conserva la evidencia.

## 8. Arquitectura de datos

**Entidades principales:** organización, sede, punto de acceso, unidad, persona, usuario, invitación, vehículo, registro de acceso, paquete, novedad, persona de interés, notificación y evento de auditoría. Las definiciones están en el PRD (sección 11).

**Criterios:**

- **Aislamiento por organización.** Cada consulta y cada escritura están limitadas a la organización del usuario. Es la garantía central de un SaaS multiempresa.
- **Separación de datos sensibles.** Las categorías de personas de interés con datos de salud o discapacidad, y los datos biométricos en fases posteriores, se almacenan con acceso restringido, cifrado adicional y registro de cada consulta.
- **Evidencias fuera de la base de datos.** Fotos y documentos se guardan en un almacenamiento especializado. La base de datos conserva solo sus referencias.
- **Auditoría inmutable.** Los registros de auditoría no se editan ni se eliminan. Solo se agregan.
- **Reportes separados de la operación.** Los reportes consultan copias o datos agregados para no afectar el ingreso en portería.
- **Retención configurable.** Cada organización define cuánto tiempo se conservan visitantes, evidencias y registros, dentro de los límites legales.

## 9. Integraciones externas

| Integración | Función | Versión | Criticidad | Respaldo si falla |
| --- | --- | --- | --- | --- |
| WhatsApp (mediante proveedor autorizado) | Notificaciones e invitaciones. | v1.0 | Alta | SMS y correo. |
| SMS | Códigos de verificación y notificaciones. | v1.0 | Alta | Correo para notificaciones. Para la verificación, el visitante puede usar correo. |
| Correo | Confirmaciones, reportes y notificaciones. | v1.0 | Media | Notificación push en la app. |
| Notificaciones push | Alertas en la app móvil. | v1.0 | Media | Se guardan en la app y se muestran al abrirla. |
| Cámaras y CCTV | Asociar evidencia visual a un evento. | v2.0 | Media | El registro se guarda sin imagen. |
| Torniquetes, talanqueras y citofonía | Apertura y estado de accesos. | v2.0 | Alta en su sede | Operación manual con registro en la app. |
| Lectores de placas (LPR) | Lectura automática de placas. | v3.0 | Media | Ingreso manual de placa. |
| Biometría | Verificación en el punto de acceso. | v3.0 | Media | Identificación por documento o QR. |

La lógica de integración se mantiene separada de la lógica de negocio. Cambiar de proveedor de mensajería o de marca de hardware no debe obligar a reescribir los dominios.

## 10. Operación sin conexión y componente local

La portería debe seguir funcionando sin internet. Esto ocurre en el descubrimiento y en el PRD (RNF-03 y RNF-10). Hay tres formas de resolverlo:

- **Opción A: componente local ligero por sede (recomendada).** Un dispositivo pequeño en la sede mantiene las invitaciones vigentes, recibe los eventos de los dispositivos de acceso y sincroniza con la nube. No es un servidor de aplicaciones ni una base de datos del cliente.
- **Opción B: solo la app con almacenamiento local.** Sirve para validar QR y registrar ingresos, pero no controla torniquetes ni talanqueras sin internet.
- **Opción C: servidor local completo.** Reproduce la arquitectura tradicional que la visión quiere eliminar. Se descarta.

La opción A requiere ajustar el principio “sin servidores locales” de la visión. La propuesta es precisar que no hay servidores de aplicaciones en la sede, sino un componente de continuidad. Esta decisión corresponde a D4.

## 11. Seguridad y privacidad

**Identidad.** Los administradores usan autenticación reforzada. Los vigilantes y residentes usan contraseña y, en fases posteriores, verificación en dos pasos. Los visitantes se verifican con un código temporal por SMS o correo antes de recibir su QR.

**Autorización.** El acceso depende de tres niveles: rol, organización y sede. Un vigilante solo ve las sedes que tiene asignadas. El operador de seguridad solo ve las organizaciones que le fueron delegadas (D3).

**Protección.** Todo tránsito de datos va cifrado. Los datos en reposo también. Las credenciales y claves se gestionan con un almacén seguro, nunca en el código ni en los dispositivos.

**Trazabilidad.** Cada escritura y cada consulta de personas de interés queda registrada con actor, fecha, hora y sede.

**Cumplimiento.** La plataforma cumple con la Ley 1581 de 2012 y su decreto reglamentario. Esto implica aviso de privacidad, autorización para el tratamiento, derechos de consulta, actualización y supresión, y un tratamiento especial para datos sensibles. El concepto legal de la Fase 0 (DS-04) define los límites finales.

**Residencia de datos.** Se debe confirmar con asesoría legal si los datos pueden almacenarse fuera de Colombia y bajo qué condiciones.

## 12. Disponibilidad, rendimiento y escalabilidad

**Metas (del PRD):**

- Respuesta menor o igual a 3 segundos en operaciones comunes (RNF-01).
- Disponibilidad de 99,9 % mensual (RNF-02).
- Operación sin conexión durante al menos 8 horas (RNF-03).

**Estrategias:**

- **Escalabilidad horizontal.** Los servicios se pueden replicar cuando crece la demanda. Las horas pico de ingreso (inicio y fin de jornada) se usan para dimensionar la capacidad.
- **Recuperación.** Respaldos automáticos con un objetivo de pérdida máxima de datos de una hora y un tiempo de recuperación de cuatro horas. Son valores propuestos, a validar con Thor.
- **Modos degradados.** Si falla la mensajería, las notificaciones usan el canal de respaldo. Si falla la nube, el componente local mantiene las decisiones de ingreso con las invitaciones vigentes.
- **Monitoreo.** Se mide el tiempo de respuesta, la disponibilidad y el éxito de las notificaciones desde el inicio del piloto.

## 13. Modelo de despliegue y multiorganización

- **Un entorno compartido con aislamiento lógico** para las organizaciones de la versión 1.0. Es el modelo más económico para un SaaS en crecimiento.
- **Entornos dedicados** solo para clientes Enterprise que lo exijan. Se ofrecen como opción de pago.
- **Operador de seguridad.** Thor puede administrar sedes de sus clientes sin acceder a datos que no le correspondan, con la trazabilidad de cada acción (D3).
- **Crecimiento.** Una nueva organización se configura sin nuevo despliegue. Una nueva sede se agrega como unidad dentro de la organización.

## 14. Tecnologías candidatas

Esta sección recoge las tecnologías sugeridas según los conocimientos actuales del equipo. No son decisiones cerradas. Se confirmarán con la prueba técnica del spike SP-03 (aplicación móvil), SP-05 (hardware) y con la estimación del costo de operación.

**Criterios de evaluación:** experiencia actual del equipo, soporte para operación sin conexión, costo de operación en la nube, integración con los SDK de los fabricantes de hardware, residencia de datos y madurez del ecosistema.

| Capacidad | Candidato principal | Alternativa | Observaciones |
| --- | --- | --- | --- |
| Lógica de negocio (servicios) | Java con Spring Boot | Otros lenguajes del equipo | Aprovecha la experiencia actual del equipo. Facilita servicios modulares por dominio. |
| Aplicación web | HTML5, CSS3 y JavaScript | Un framework de interfaz, a decidir | Suficiente para administración y reportes. Un framework facilita el mantenimiento a medida que crece. |
| Aplicación móvil | PWA (Opción A) | Aplicación nativa multiplataforma (Opción B) | La PWA reutiliza el conocimiento web, pero tiene limitaciones en notificaciones y almacenamiento sin conexión en iOS. La Opción B cubre mejor la operación en portería. Decisión D6. |
| Base de datos | PostgreSQL | SQL Server | PostgreSQL es una opción de código abierto con costo bajo. SQL Server se considera si el equipo tiene más experiencia con él. |
| Infraestructura en la nube | Azure o AWS | Otro proveedor con región en Latinoamérica | Se evaluará con el costo mensual proyectado y la residencia de datos. |
| Almacenamiento de evidencias | Servicio de almacenamiento de objetos del proveedor de nube elegido | Ninguna | Se elige junto con el proveedor de nube. |
| Componente local (edge) | Dispositivo ligero con sincronización a la nube | A definir con SP-05 | Depende de los SDK y de los modelos de hardware de los clientes piloto. |
| Mensajería | Proveedor autorizado de WhatsApp Business, más SMS y correo | Otros proveedores de SMS y correo | Decisión D7. |

## 15. Decisiones arquitectónicas

| ID | Decisión | Estado | Justificación |
| --- | --- | --- | --- |
| ADR-01 | Arquitectura SaaS multiorganización con aislamiento lógico. | Aprobada | Crecimiento sin nuevo despliegue por cliente. |
| ADR-02 | Nube primero. | Aprobada | Evita inversión en servidores y reduce el costo de implementación. |
| ADR-03 | Canales por rol: app móvil para vigilantes, residentes, empleados y estudiantes; web para administradores y operadores; enlace web para visitantes. | Actualizada (la base decía “app para todos”) | Los administradores trabajan en escritorio y los visitantes no deben instalar nada. |
| ADR-04 | Componente local por sede para continuidad operativa. | Pendiente (D4) | Necesario para torniquetes y portería sin internet. |
| ADR-05 | Integración de hardware mediante adaptadores por fabricante. | Pendiente (SP-05) | Permite sumar marcas sin reescribir el núcleo. |
| ADR-06 | Canal de respaldo para cada notificación crítica. | Propuesta | Evita pérdida de avisos cuando falla un proveedor. |
| ADR-07 | Auditoría de solo escritura. | Propuesta | Garantiza trazabilidad confiable para cumplimiento. |
| ADR-08 | Datos sensibles aislados y con acceso restringido. | Propuesta (pendiente DS-04) | Requisito de la Ley 1581 y de la categoría informativa de personas de interés. |

## 16. Riesgos arquitectónicos

- **Conflictos de sincronización.** Dos registros sin conexión pueden contradecirse al sincronizar. Mitigación: reglas de conflicto y revisión del administrador (HU-04).
- **Dependencia de WhatsApp.** Cambios de política o de costos afectan la propuesta. Mitigación: canales de respaldo (ADR-06).
- **Heterogeneidad de hardware.** Cada marca tiene su propio SDK y sus limitaciones. Mitigación: adaptadores por fabricante (ADR-05) y piloto con una sola marca.
- **Errores de aislamiento entre organizaciones.** Un fallo podría exponer datos de un cliente a otro. Mitigación: pruebas automatizadas de aislamiento y revisión de cada consulta.
- **Tratamiento de datos sensibles.** Un uso indebido tiene consecuencias legales. Mitigación: ADR-08 y revisión legal antes de la categoría informativa.
- **Picos de demanda.** Las horas de ingreso concentran la mayor carga. Mitigación: escalabilidad horizontal y pruebas de carga antes del piloto.
- **Dependencia de un solo proveedor de nube.** Mitigación: lógica de negocio desacoplada de servicios específicos del proveedor.

## 17. Trazabilidad con PRD y backlog

| Componente o criterio | Requisitos PRD | Ítems del backlog |
| --- | --- | --- |
| Identidad y acceso | RF-21, RNF-04 | EN-02, HU-16 |
| Auditoría | RF-23, RNF-09 | EN-03, HU-18 |
| Multiorganización | RNF-08 | EN-01, HU-20, HU-29 |
| Operación sin conexión | RNF-03, RNF-10 | EN-08, HU-04, SP-02 |
| Componente local | RNF-10, D4 | EN-10, DS-08 |
| Mensajería | RF-19, RF-20 | HU-15, PIL-02, SP-01 |
| Cifrado y cumplimiento | RNF-04, RNF-05 | EN-04, EN-07, CUM-01, CUM-02, CUM-03 |
| Rendimiento | RNF-01 | EN-06, OPT-01 |
| Disponibilidad | RNF-02 | EN-05, MET-01 |
| Accesibilidad | RNF-06 | AM-04 |
| Aplicación móvil | RNF-07, D6 | AM-01 a AM-05, SP-03 |

## 18. Pendientes y próximos pasos

1. Cerrar D3 (rol de Thor) con la reunión DS-06.
2. Cerrar D4 (componente local) con DS-08 y el análisis de costos de la opción A.
3. Cerrar D6 (tecnología móvil) con el spike SP-03.
4. Validar con Thor los valores propuestos de recuperación de datos (objetivo de pérdida y tiempo de restauración).
5. Confirmar con asesoría legal la residencia de datos y el tratamiento de datos sensibles (DS-04).
6. Actualizar este documento a la versión 1.1 con las decisiones tomadas.

## 19. Conclusión

La arquitectura propuesta permite una plataforma en la nube, modular y multiorganización, que se integra con la infraestructura existente de cada cliente y sigue funcionando cuando falla internet. Su crecimiento va de un MVP centrado en visitantes, vehículos, paquetería y novedades hacia un ecosistema de gestión de accesos y operación. Las decisiones que faltan (componente local, tecnología móvil y rol de Thor) son las que más afectan el costo y el plazo, por lo que deben cerrarse antes del primer sprint de desarrollo.
