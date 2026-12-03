# ADR-003 Arquitectura Multicanal por Perfil Operativo

| Campo | Valor |
|---|---|
| **Estado** | Aprobada |
| **Fecha** | Diciembre de 2026 |
| **Prioridad** | Alta |
| **Responsable** | Líder de desarrollo |

## Contexto

Los perfiles que usan OdinCore tienen necesidades distintas. El administrador trabaja en escritorio y genera reportes. El vigilante está en movimiento, escanea QR y registra novedades. El residente necesita aprobar visitantes de inmediato. El visitante no debe instalar nada. El descubrimiento mostró que tres de cuatro participantes usarían una aplicación móvil, y que una operación grande prefería control de escritorio (Insight H-F5).

## Problema

¿Qué canal debe usar cada perfil para reducir fricción sin duplicar la lógica del negocio?

## Alternativas evaluadas

### Opción A: una sola aplicación para todos los perfiles

- Ventajas: un solo producto que mantener.
- Desventajas: experiencia genérica; funciones de administración en el celular; visitantes obligados a instalar.

### Opción B: canal por perfil

Cada perfil usa el canal que mejor responde a su trabajo, y todos consumen los mismos servicios de negocio.

- Ventajas: experiencia optimizada por rol; el visitante no instala nada.
- Desventajas: dos experiencias que mantener (web y móvil) y un enlace de visitante.

### Opción C: solo web responsiva

- Ventajas: una sola base de código.
- Desventajas: la operación de portería depende de cámara, notificaciones y uso sin conexión, que una web limita.

## Decisión tomada

Se adopta la **Opción B**:

| Perfil | Canal | Justificación |
|---|---|---|
| Administrador | Web | Configuración, reportes y auditoría requieren pantallas amplias. |
| Operador de seguridad | Web | Gestión de varias sedes desde escritorio. |
| Vigilante | Aplicación móvil | Escaneo de QR, cámara, operación en portería y uso sin conexión. |
| Residente, empleado, estudiante | Aplicación móvil | Aprobaciones inmediatas y notificaciones push. |
| Visitante | Enlace web | Verifica su identidad y recibe su QR sin instalar nada. |

## Consecuencias positivas

- Cada perfil tiene el canal con menor fricción.
- El visitante no requiere cuenta ni instalación (HU-06).
- Los canales comparten los mismos servicios, por lo que las reglas no se duplican.

## Consecuencias negativas

- Se mantienen al menos dos experiencias de interfaz.
- Las pruebas deben cubrir los flujos en ambos canales.

## Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Divergencia funcional entre web y móvil | Media | Medio | Contratos de servicio compartidos y pruebas de regresión por rol. |
| Permisos aplicados de forma distinta en cada canal | Baja | Alto | Autorización en el servicio, no en la interfaz. |
| Accesibilidad incompleta en un canal | Media | Medio | Criterios WCAG 2.1 AA verificados en ambos (RNF-06). |

## Impacto en la arquitectura

- La lógica de negocio vive en los servicios, nunca en la interfaz.
- La matriz de permisos del PRD (sección 4) se aplica en el servicio.
- Historias afectadas: AM-01 a AM-05, HU-05 a HU-08.

## Referencias

- Arquitectura de Alto Nivel v1.0: ADR-03 (versión actualizada) y sección 4.
- PRD v1.0: sección 4.2 y RNF-06, RNF-07.
- Customer Discovery Report v2.0 y Insights Estratégicos (Insight 4).
