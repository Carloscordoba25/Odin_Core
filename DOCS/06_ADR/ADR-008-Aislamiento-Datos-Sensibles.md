# ADR-008 Aislamiento de Datos Sensibles

| Campo | Valor |
|---|---|
| **Estado** | Propuesta (pendiente de concepto legal, DS-04) |
| **Fecha** | Diciembre de 2026 |
| **Prioridad** | Alta |
| **Responsable** | Líder de desarrollo, con apoyo legal |

## Contexto

La plataforma podrá registrar personas de interés con categoría informativa (movilidad reducida, discapacidad visual o auditiva, necesidad de acompañamiento) y, en la versión 3.0, datos biométricos. Estos datos tienen un nivel de protección superior al de los datos generales en la Ley 1581 de 2012.

## Problema

¿Cómo proteger los datos sensibles y limitar su acceso sin impedir las funciones operativas que dependen de ellos?

## Alternativas evaluadas

### Opción A: mismo tratamiento que los datos generales

- Ventajas: implementación simple.
- Desventajas: incumple el principio de protección reforzada; riesgo legal y reputacional.

### Opción B: almacenamiento separado con controles reforzados

Los datos sensibles se guardan con cifrado adicional, roles especiales, consentimiento explícito y registro de cada consulta.

- Ventajas: protección proporcional al riesgo.
- Desventajas: mayor complejidad y costo de controles.

### Opción C: no almacenar datos sensibles

Solo se guarda una referencia a un sistema externo.

- Ventajas: reduce la responsabilidad de la plataforma.
- Desventajas: no siempre es posible; depende del tercero y limita las alertas en portería.

## Decisión tomada

Se propone la **Opción B**. Para datos biométricos, la opción C se evaluará como alternativa en el concepto legal.

### Datos protegidos

- Datos biométricos (versión 3.0).
- Datos de salud y discapacidad asociados a personas de interés.
- Otros datos que el concepto legal clasifique como sensibles.

### Controles

- Cifrado adicional de los campos sensibles.
- Acceso solo para roles autorizados, con una alerta mínima para el vigilante.
- Registro en auditoría de cada consulta (ADR-007).
- Consentimiento explícito, con finalidad y posibilidad de revocación.
- Exclusión de los datos sensibles de exportaciones generales de reportes.
- Retención más corta que la de los datos generales.

### Normativa aplicable

- Ley 1581 de 2012 y su decreto reglamentario.
- Principios de finalidad, autorización previa, minimización y confidencialidad.
- Derecho del titular a conocer, actualizar, rectificar y suprimir sus datos.
- El titular no está obligado a suministrar datos sensibles y debe ser informado de la finalidad de su tratamiento.

## Consecuencias positivas

- Protección proporcional al riesgo.
- Cumplimiento con la normativa de habeas data.
- Confianza de los clientes que gestionan personas con discapacidad o necesidades especiales.

## Consecuencias negativas

- Restricciones en reportes y exportaciones.
- Costo de controles adicionales.
- Fricción en el registro, que debe incluir el consentimiento.

## Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Acceso indebido a datos sensibles | Media | Alto | Roles especiales, cifrado y auditoría de cada consulta. |
| Uso discriminatorio de la información | Baja | Alto | Alertas limitadas a la acción operativa y capacitación de vigilantes. |
| Tratamiento sin consentimiento vigente | Media | Alto | Validación del consentimiento antes de crear la categoría (ver restricción en UML). |
| Clasificación incorrecta del dato | Media | Medio | Concepto legal (DS-04) y lista cerrada de categorías. |

## Impacto en la arquitectura

- Clases PersonaDeInteres y Consentimiento (UML v1.1).
- Reglas de integridad: la categoría informativa requiere consentimiento vigente.
- Historias: HU-19 (v1.1, categorías positiva y operativa), HU-28 (v2.0, categoría informativa), HU-30 (v3.0, biometría).

## Referencias

- PRD v1.0: RF-24, decisión D5, RNF-05.
- Arquitectura de Alto Nivel v1.0: sección 8 y 11.
- Product Backlog v1.0: CUM-03, DS-04.
