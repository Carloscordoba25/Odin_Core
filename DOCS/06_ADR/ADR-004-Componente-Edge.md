# ADR-004 Componente Edge para Continuidad Operativa

| Campo | Valor |
|---|---|
| **Estado** | Propuesta (pendiente de aprobación en D4, Sprint 0) |
| **Fecha** | Diciembre de 2026 |
| **Prioridad** | Muy alta |
| **Responsable** | Líder de desarrollo |

## Contexto

La portería no puede detenerse cuando falla internet. Los torniquetes y las talanqueras deben seguir operando. El PRD exige operación sin conexión de al menos 8 horas (RNF-03) y un componente local por sede (RNF-10). La visión original propone eliminar servidores locales, pero el requisito de continuidad no puede cumplirse solo con la nube.

Esta decisión afecta directamente la infraestructura, los costos por sede, la operación sin conexión y la integración con hardware.

## Problema

¿Cómo mantener la operación de acceso cuando falla internet sin reintroducir la infraestructura tradicional que el producto busca eliminar?

## Alternativas evaluadas

### Opción A: cloud más edge

Un dispositivo ligero en cada sede mantiene invitaciones vigentes, recibe eventos de los dispositivos de acceso y sincroniza con la nube.

- Ventajas: continuidad operativa; control de hardware sin depender de la red; carga local mínima.
- Desventajas: un dispositivo más que instalar, actualizar y asegurar en cada sede.

### Opción B: cloud puro

Toda la lógica vive en la nube.

- Ventajas: sin hardware adicional en la sede.
- Desventajas: sin internet no se valida QR nuevo ni se controlan torniquetes; no cumple RNF-03.

### Opción C: servidor local completo

Se instala un servidor con la aplicación completa en cada sede.

- Ventajas: operación total sin internet.
- Desventajas: costo de hardware, mantenimiento, actualizaciones manuales y personal técnico en sitio. Reproduce el problema que el producto resuelve. Descartada.

## Decisión tomada

Se propone la **Opción A**. El componente local es ligero: no ejecuta la aplicación completa, sino las reglas mínimas de validación, el control de dispositivos y la cola de sincronización (ADR-009).

Esta propuesta requiere ajustar la visión: el principio "eliminación de servidores locales" se precisa como "sin servidores de aplicación en la sede; solo un componente de continuidad".

## Escenarios de pérdida de internet

| Escenario | Cloud puro (B) | Cloud más edge (A) |
|---|---|---|
| Corte corto (menos de una hora) con invitaciones ya emitidas | Se bloquea la validación. | Se valida con las invitaciones sincronizadas. |
| Corte de 8 horas | Operación detenida. | Operación continua con sincronización posterior. |
| Apertura de torniquete o talanquera | No disponible. | Disponible desde el componente local. |
| Emisión de invitaciones nuevas durante el corte | No disponible. | No disponible; se emiten al recuperar la conexión. |
| Registro de ingreso y salida | Se pierde o se anota en papel. | Se guarda localmente y se sincroniza. |
| Falla del componente local | No aplica. | Operación manual con registro en la app; riesgo a mitigar. |

## Consecuencias positivas

- Continuidad operativa real en portería.
- Acceso a dispositivos de campo sin depender de la red.
- Costo menor que un servidor completo por sede.

## Consecuencias negativas

- Un componente más que instalar, configurar y mantener.
- Actualizaciones remotas obligatorias.
- Complejidad adicional en la sincronización.
- Costo unitario por sede.

## Impacto económico

El costo del componente (adquisición, instalación y soporte remoto) debe compararse con el costo de un servidor completo y con el costo de pérdidas operativas por corte. La comparación se cierra en el análisis de D4. No se incluyen cifras en este documento hasta contar con cotizaciones.

## Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Falla física del componente | Media | Alto | Procedimiento de operación manual y repuesto por sede. |
| Actualización remota fallida | Baja | Alto | Actualizaciones firmadas y reversión automática. |
| Acceso no autorizado al componente | Media | Alto | Cifrado, credenciales por dispositivo y auditoría. |
| Incompatibilidad con modelos de una marca | Media | Medio | Certificación por modelo en SP-05. |

## Impacto en la arquitectura

- Clase Dispositivo y adaptadores de hardware (ADR-005).
- Persistencia offline y sincronización (ADR-009).
- Historias: EN-10, HU-04, HU-22, HU-23; spike SP-02 para QR validable sin conexión.

## Referencias

- PRD v1.0: RNF-03, RNF-10 y decisión D4.
- Arquitectura de Alto Nivel v1.0: sección 10.
- Product Backlog v1.0: EN-10, SP-02, DS-08.
