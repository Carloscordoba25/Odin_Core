# ADR-001 SaaS Multiorganización

| Campo | Valor |
|---|---|
| **Estado** | Aprobada |
| **Fecha** | Diciembre de 2026 |
| **Prioridad** | Alta |
| **Responsable** | Líder de desarrollo |

## Contexto

OdinCore atenderá a distintos tipos de organizaciones: conjuntos residenciales, empresas privadas, universidades y empresas de seguridad que administran sedes de sus clientes. Varias de ellas usarán el sistema de forma independiente, y el operador de seguridad necesitará gestionar sedes de más de un cliente (decisión D3).

## Problema

¿Cómo alojar a muchas organizaciones en una misma plataforma sin mezclar sus datos, manteniendo costos y tiempos de implementación bajos?

## Alternativas evaluadas

### Opción A: base de datos compartida con aislamiento lógico

Todas las organizaciones comparten la misma base de datos. Cada registro lleva el identificador de su organización y el control de acceso se aplica en la capa de servicios.

- Ventajas: menor costo por cliente, actualización centralizada, creación rápida de nuevas organizaciones.
- Desventajas: un error de autorización puede exponer datos entre organizaciones; el aislamiento depende de disciplina en el código.

### Opción B: base de datos por organización

Cada cliente tiene su propia base o esquema dedicado dentro de la plataforma.

- Ventajas: aislamiento físico más fuerte; restauración de datos por cliente más simple.
- Desventajas: mayor costo de operación; migraciones que deben repetirse por cada cliente; creación de organizaciones más lenta.

### Opción C: despliegue dedicado por cliente

Cada cliente tiene una instancia completa de la plataforma.

- Ventajas: máximo aislamiento y personalización.
- Desventajas: costo más alto, mantenimiento multiplicado y pérdida de la ventaja de SaaS.

## Decisión tomada

Para el plan estándar se usa la **Opción A**. Las opciones B y C quedan disponibles como alternativa de pago para clientes Enterprise que lo exijan, sin cambiar el modelo de datos.

## Consecuencias positivas

- Costo marginal bajo por cliente nuevo.
- Actualizaciones y mejoras llegan a todas las organizaciones al mismo tiempo.
- Permite reportes consolidados para operadores con varias sedes (HU-29).

## Consecuencias negativas

- El aislamiento depende de la correcta implementación de la autorización.
- Un problema de rendimiento puede afectar a varias organizaciones a la vez.
- La personalización por cliente es más limitada.

## Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Consulta que devuelve datos de otra organización | Media | Alto | Pruebas automáticas de aislamiento en cada compilación; revisión de consultas. |
| Un cliente consume recursos de todos | Media | Medio | Límites de uso por organización y monitoreo. |
| Un cliente exige datos aislados físicamente | Media | Medio | Opción de pago para entornos dedicados (Opción B o C). |
| Restauración de datos de un solo cliente | Baja | Medio | Respaldos segmentados por organización. |

## Impacto en la arquitectura

- Todas las entidades del modelo pertenecen a una Organizacion (ver diagrama UML v1.1).
- La autorización se aplica por organización, sede y rol.
- EN-01 (modelo multiorganización) y HU-20 y HU-29 dependen de esta decisión.

## Referencias

- PRD v1.0: RF-21, RNF-08.
- Arquitectura de Alto Nivel v1.0: ADR-01 y sección 13.
- Product Backlog v1.0: EN-01, HU-20, HU-29.
