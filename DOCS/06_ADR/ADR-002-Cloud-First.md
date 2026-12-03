# ADR-002 Cloud First

| Campo | Valor |
|---|---|
| **Estado** | Aprobada |
| **Fecha** | Diciembre de 2026 |
| **Prioridad** | Alta |
| **Responsable** | Líder de desarrollo |

## Contexto

El cliente inicial quiere evitar la compra de servidores y máquinas dedicadas. El descubrimiento mostró que los clientes sufren por instalaciones complejas y dependencia de servidores locales (Insight 1, Customer Discovery Report v2.0).

## Problema

¿Dónde debe desplegarse la plataforma para reducir costos de implementación y mantenimiento, manteniendo una disponibilidad de 99,9 %?

## Alternativas evaluadas

### Opción A: on-premise

Servidores instalados en cada cliente o sede.

- Ventajas: control total de la infraestructura del cliente.
- Desventajas: inversión inicial, personal técnico en sitio, actualizaciones manuales y disponibilidad dependiente de cada instalación.

### Opción B: híbrida

Núcleo de negocio en un servidor local y componentes de respaldo en la nube.

- Ventajas: operación sin internet en el núcleo.
- Desventajas: dos entornos que mantener, complejidad de sincronización y costo de infraestructura local.

### Opción C: cloud first

Núcleo de negocio en la nube. Solo se instala en sede un componente mínimo cuando la operación lo requiere (ADR-004).

- Ventajas: sin inversión en servidores, actualizaciones centralizadas, escalabilidad horizontal y alta disponibilidad.
- Desventajas: dependencia de la conectividad, costos recurrentes y dependencia de un proveedor de nube.

## Decisión tomada

Se adopta la **Opción C**. El único componente local permitido es el definido en ADR-004.

## Consecuencias positivas

- No hay inversión en hardware por cliente.
- Las mejoras se entregan a todas las organizaciones sin visitas técnicas.
- La plataforma escala por demanda.
- Reduce el tiempo de implementación de una sede nueva.

## Consecuencias negativas

- Las funciones en línea dependen de internet, salvo lo cubierto por ADR-004 y ADR-009.
- Los costos crecen con el uso y deben controlarse por cliente.
- El cambio de proveedor de nube tiene un costo técnico.

## Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Caída de internet en la sede | Media | Alto | Componente local (ADR-004) y persistencia offline (ADR-009). |
| Aumento de costos de nube | Media | Medio | Monitoreo de consumo por organización y ajuste de planes. |
| Cambio de condiciones del proveedor | Baja | Medio | Lógica de negocio desacoplada de servicios específicos. |
| Datos almacenados fuera de Colombia | Media | Alto | Validar residencia de datos con asesoría legal antes de elegir región. |

## Impacto en la arquitectura

- Servicios sin estado para escalar horizontalmente.
- Respaldos automáticos y monitoreo desde el primer piloto (EN-05).
- La región de nube se elige por latencia, costo y residencia de datos.

## Referencias

- Documento de Visión del Producto v1.0.
- Arquitectura de Alto Nivel v1.0: ADR-02.
- PRD v1.0: RNF-02, RNF-10.
- Product Backlog v1.0: EN-05.
