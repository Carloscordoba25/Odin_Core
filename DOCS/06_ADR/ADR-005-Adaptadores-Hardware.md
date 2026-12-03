# ADR-005 Integración de Hardware mediante Adaptadores por Fabricante

| Campo | Valor |
|---|---|
| **Estado** | Propuesta (pendiente de validación en SP-05) |
| **Fecha** | Diciembre de 2026 |
| **Prioridad** | Muy alta |
| **Responsable** | Líder de desarrollo |

## Contexto

Los clientes tienen marcas distintas: Hikvision (incluida la línea Hilook), Dahua, ZKTeco, Rosslare y Suprema. Algunos clientes se condicionan a una marca específica, y la plataforma no puede depender de una sola (Customer Discovery Report v2.0).

## Problema

Cada fabricante tiene su propia API, su propio SDK y sus protocolos. Si el dominio del negocio conoce esos detalles, cada marca nueva obliga a modificar la lógica de ingreso, lo que aumenta el riesgo y el costo.

## Alternativas evaluadas

### Opción A: integración directa en el dominio

La lógica de cada marca se escribe dentro de los servicios de negocio, con condicionales por marca.

- Ventajas: implementación inicial rápida.
- Desventajas: alto acoplamiento; cada marca nueva modifica el núcleo; pruebas difíciles.

### Opción B: adaptadores detrás de una interfaz común

Se define una interfaz única (conectar, enviar comandos, recibir eventos). Cada fabricante se implementa como un adaptador. Una fábrica entrega el adaptador según la marca del dispositivo.

- Ventajas: bajo acoplamiento; el dominio no cambia al agregar marcas; pruebas con simuladores.
- Desventajas: cada adaptador debe construirse y mantenerse; la interfaz común puede limitar funciones propias de una marca.

### Opción C: middleware de terceros unificado

Un producto externo expone una API única para todas las marcas.

- Ventajas: menos adaptadores propios.
- Desventajas: dependencia externa, costo recurrente, cobertura limitada por modelo y pérdida de control del roadmap.

## Decisión tomada

Se propone la **Opción B**.

- La interfaz `Adaptador` define el contrato común.
- La `FabricaAdaptadores` resuelve la implementación a partir de la marca del `Dispositivo`.
- Cada implementación vive en la capa de integración, fuera del modelo de dominio.
- La primera implementación (Hikvision y Hilook, marca piloto) define el contrato final durante el spike SP-05.

## Consecuencias positivas

- Agregar Dahua, ZKTeco, Rosslare o Suprema no cambia el dominio.
- Los fallos de una marca quedan aislados en su adaptador.
- Las pruebas se hacen con simuladores, sin hardware real en cada ciclo.

## Consecuencias negativas

- Esfuerzo de construcción y mantenimiento por cada fabricante.
- Certificación necesaria por modelo, no solo por marca.
- Posible necesidad de ajustar el contrato al conocer la primera implementación.

## Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Diferencias de comportamiento entre modelos de una misma marca | Alta | Medio | Matriz de compatibilidad por modelo validada en piloto. |
| Cambio de SDK o API del fabricante | Media | Medio | Pruebas de contrato y versiones fijadas. |
| Licencias o restricciones del SDK | Media | Alto | Revisión de licencias antes de comprometer una marca. |
| Documentación insuficiente del fabricante | Media | Alto | Priorizar marcas con documentación pública en la hoja de ruta. |

## Impacto en la arquitectura

- Clases Dispositivo, Adaptador y FabricaAdaptadores (diagrama UML v1.1).
- Dependencia directa de ADR-004: los adaptadores se ejecutan en el componente local.
- Historias: HU-21 (CCTV), HU-22 (torniquetes), HU-23 (citofonía), SP-05.

## Referencias

- PRD v1.0: RNF-10, sección 12 de integraciones.
- Arquitectura de Alto Nivel v1.0: ADR-05 y sección 9.
- Diagrama UML de Clases v1.1, sección 4.
