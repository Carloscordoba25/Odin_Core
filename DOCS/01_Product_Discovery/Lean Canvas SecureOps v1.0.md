# Lean Canvas: SecureOps v1.0


Ordené el canvas como indica el documento de construcción: primero Problema, luego Clientes, Propuesta de Valor, Solución y Ventaja Competitiva, y después el resto de bloques.

## 1. Problema

1. **Software de terceros costoso y obsoleto.** Requiere conocimientos técnicos para instalarse, depende de servidores locales y no escala. Hoy Thor paga un canon mensual por él.
2. **Registros sin contexto.** El sistema actual solo registra la entrada, sin observaciones (por ejemplo, "ingresa con portátil, serial X, autorizado por Coordinación Académica").
3. **Procesos fragmentados y manuales.** Visitantes, vehículos, paquetería y accesos se gestionan por separado, con poca trazabilidad y baja movilidad para vigilantes y administradores.

## 2. Segmentos de clientes

- **Quien paga:** Thor Seguridad (cliente directo inicial). Universidades, conjuntos residenciales y empresas privadas son los clientes finales de Thor. Falta definir si ellos pagan a Thor o directamente a SecureOps.
- **Quien usa:** vigilantes, administradores, residentes, estudiantes, empleados, contratistas, proveedores y visitantes.
- **Early adopters:** clientes actuales de Thor con alto flujo de visitantes, paquetería o novedades que hoy no pueden registrar.

## 3. Propuesta única de valor

> Controla el acceso de tu sede desde la nube: visitantes, vehículos, paquetería y novedades con evidencia, desde web o celular, sin servidores locales y con el hardware que ya tienes.

## 4. Solución

| Problema | Solución | Módulo |
| --- | --- | --- |
| Software difícil de instalar y mantener | Plataforma 100% cloud con actualizaciones automáticas | Plataforma base |
| Registros sin contexto | Registro de novedades con observaciones y evidencia fotográfica | Registro de novedades |
| Procesos manuales de visitantes | Invitaciones digitales con validación por correo o SMS, QR y código temporal | Gestión de visitantes |
| Paquetería sin trazabilidad | Recepción, evidencia fotográfica, entrega y confirmación | Gestión de paquetería |
| Control vehicular disperso | Registro de vehículos, parqueaderos e historial, con lectura de placas (LPR) | Gestión vehicular |
| Sin seguimiento de personas relevantes | Lista de personas de interés (positivas, informativas y operativas) | Personas de interés |
| Vigilante atado a un computador | App móvil para todos los roles | Aplicación móvil |

## 5. Canales

- Fuerza de ventas de Thor como canal inicial.
- Venta directa a universidades y conjuntos residenciales.
- Integradores e instaladores de hardware de las marcas soportadas.
- Demostraciones y contenido sobre control de acceso.
- Notificaciones por WhatsApp como canal de operación para usuarios finales.

## 6. Flujo de ingresos

- **Licencia base por sede**, que incluye plataforma web, app, soporte, actualizaciones y una cantidad base de usuarios.
- **Bloques adicionales de usuarios** (Start: 500 usuarios; Business: 2.000; Enterprise: personalizado y multisede).
- **Módulos premium** como LPR, biometría o CCTV, a validar.
- **Implementación única** por sede o por integración de marca.
- **Comisión por proyecto**, la idea de Thor. Requiere análisis, porque puede convertir el producto en un modelo de reventa con márgenes bajos.

Los precios aún no están definidos. Hay que validar cuánto está dispuesto a pagar Thor frente al canon que paga hoy.

## 7. Estructura de costos

- Infraestructura cloud, que crece con sedes y usuarios.
- Mensajería: costos por mensaje de WhatsApp y SMS.
- Desarrollo y mantenimiento (web y móvil).
- Certificación e integración de hardware de Hikvision, Dahua, ZKTeco, Rosslare y Suprema.
- Soporte y costos de implementación por sede.
- Comisiones de canal, si Thor o integradores venden el producto.

## 8. Métricas clave

- Sedes activas y usuarios por licencia; porcentaje de uso de los bloques contratados.
- Tiempo de registro de ingreso y de visitante, y tiempo de implementación por sede.
- Porcentaje de invitaciones digitales utilizadas.
- Novedades registradas con evidencia por semana.
- MRR, ARPA, churn, CAC y periodo de recuperación de la inversión.

## 9. Ventaja competitiva

Hoy no tenemos una ventaja injusta. Las que menciona el documento (cloud, multimarca, WhatsApp, multisede) pueden copiarse. Las ventajas reales que podrían construirse son:

- **Know-how operativo de Thor:** flujos de campo, reglas de novedades y la lista de personas de interés, validados en operación real.
- **Integraciones certificadas** con las cinco marcas, que requieren tiempo y esfuerzo de copiar.
- **Canal de distribución** a través de Thor y sus clientes actuales.
- **Datos acumulados** de visitantes, vehículos y novedades, que mejoran con el uso.

Recomiendo invertir el esfuerzo en las dos primeras.

## Riesgos y supuestos a validar

- **Cliente ambiguo:** Thor, la organización final y el usuario operativo tienen intereses distintos. Hay que definir quién paga y quién decide.
- **"Eliminación de servidores locales" vs. operación offline:** torniquetes y talanqueras necesitan seguir funcionando si cae internet. Probablemente se necesite un dispositivo local (gateway) en cada sede.
- **"Compatible con cualquier fabricante":** es una promesa excesiva. Conviene comunicar marcas soportadas y una hoja de ruta.
- **Competidor sin investigar:** no sabemos qué software usa Thor, cuánto cuesta ni qué le molesta. Sin ese dato, el canvas parte de supuestos.
- **Datos sensibles:** biometría y datos de personas con discapacidad son datos sensibles. En Colombia aplica la Ley 1581 de 2012 (habeas data). Conviene consultar con un asesor legal antes del lanzamiento.

## Próximos pasos

1. Entrevistar a Thor y a 3 o 5 clientes finales (vigilantes, administradores y residentes).
2. Hacer un benchmark del software actual de Thor (costo, funciones, quejas).
3. Definir dos o tres modelos de precio y probarlos con Thor.
4. Publicar el canvas como v1.1 con los supuestos validados.
