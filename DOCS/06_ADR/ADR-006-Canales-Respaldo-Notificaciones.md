# ADR-006 Canal de Respaldo para Notificaciones

| Campo | Valor |
|---|---|
| **Estado** | Propuesta |
| **Fecha** | Diciembre de 2026 |
| **Prioridad** | Media |
| **Responsable** | Líder de desarrollo |

## Contexto

Las notificaciones son parte central del flujo: avisan al residente de un visitante, de un paquete o de una novedad. WhatsApp es el canal preferido por los usuarios, pero tiene costos por conversación, exige plantillas aprobadas fuera de la ventana de 24 horas y depende de un proveedor externo (riesgo RT-03).

## Problema

¿Cómo garantizar que un aviso importante llegue al destinatario aunque falle un canal, sin enviar duplicados innecesarios ni generar costos evitables?

## Alternativas evaluadas

### Opción A: canal único

Solo WhatsApp.

- Ventajas: un solo proveedor y costos simples.
- Desventajas: sin respaldo ante fallas del proveedor o de plantillas no aprobadas.

### Opción B: jerarquía con respaldo

Se intenta el canal primario y, si no hay entrega confirmada en un tiempo definido, se usa el siguiente canal.

- Ventajas: entrega confiable; costos controlados.
- Desventajas: requiere reglas de activación y registro de entrega.

### Opción C: envío simultáneo por todos los canales

- Ventajas: máxima probabilidad de entrega.
- Desventajas: costo más alto, duplicidad de mensajes y fatiga del usuario.

## Decisión tomada

Se propone la **Opción B**, con la jerarquía general:

```text
WhatsApp
↓ (sin entrega confirmada)
Push Notification
↓ (sin entrega confirmada)
SMS
↓ (sin entrega confirmada)
Correo electrónico
```

Para eventos críticos hay excepciones por tipo de evento:

| Evento | Canal primario | Respaldo | Requiere confirmación |
|---|---|---|---|
| Aprobación de visitante no programado | Push | WhatsApp, luego SMS | Sí: respuesta del residente. |
| Llegada de visitante programado | WhatsApp | Push, luego SMS | No. |
| Paquete recibido | WhatsApp | Push, luego correo | Sí: confirmación de entrega. |
| Novedad crítica | Push y WhatsApp en simultáneo | SMS | Sí: acuse de recibo. |
| Código de verificación | SMS | Correo | Sí: código ingresado. |
| Reporte programado | Correo | No aplica | No. |

**Tiempo de espera antes del respaldo:** valor propuesto de 5 minutos, configurable por tipo de evento.

## Consecuencias positivas

- Los avisos críticos llegan aunque falle un canal.
- Se controla el costo al usar el canal pago solo cuando hace falta.

## Consecuencias negativas

- Reglas de activación más complejas.
- Riesgo de duplicidad si el estado de entrega llega tarde.

## Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Plantilla de WhatsApp no aprobada a tiempo | Media | Alto | Iniciar el trámite en Sprint 0 (SP-01). |
| Aumento de costos de mensajería | Media | Medio | Monitoreo por organización y respaldos configurables. |
| Duplicidad de mensajes | Media | Bajo | Identificador único por notificación y confirmación de entrega. |
| Envío sin consentimiento o fuera de las preferencias | Baja | Alto | Validar preferencias antes de cada envío (HU-25). |

## Impacto en la arquitectura

- Clases Notificacion, PlantillaMensaje y PreferenciaNotificacion (UML v1.1).
- RF-20 y el registro del estado de entrega.
- Historias: HU-15, HU-25, HU-26, PIL-02, SP-01.

## Referencias

- PRD v1.0: RF-19, RF-20.
- Arquitectura de Alto Nivel v1.0: sección 9 y riesgo RT-03.
