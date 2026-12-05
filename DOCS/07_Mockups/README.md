# Mockups de OdinCore

Pantallas de referencia del MVP y de las versiones posteriores, organizadas por módulo. Cada archivo es una captura del diseño original, renombrada según su función.

## Estructura

```text
07_Mockups/
├── 01_Plataforma_Base/           Acceso, inicio y selección de sede
├── 02_Control_Acceso/            Ingresos, salidas, validación QR e historial
├── 03_Visitantes/                Invitaciones, QR, aprobación remota e historial
├── 04_Vehiculos/                 Registro e ingreso vehicular
├── 05_Paqueteria/                Registro, entrega y listas de paquetes
├── 06_Novedades/                 Creación, lista y seguimiento de novedades
├── 07_Notificaciones/            WhatsApp y notificaciones push
├── 08_Estados_Transversales/     Sin conexión, sincronización, errores y permisos
├── 09_Web_Administracion/        Pantallas web del administrador de la organización
├── 10_Web_Operador/              Pantallas web del operador de seguridad
└── README.md
```

## Criterios de organización

- **01 a 07:** módulos funcionales de la app móvil, en el orden de la estructura de referencia.
- **08:** estados que se repiten en varios módulos (conexión, sincronización, errores y confirmaciones). Se separan para no repetirlos dentro de cada módulo.
- **09 y 10:** pantallas web de escritorio. Se separan por rol: administrador de la organización y operador de seguridad, que tiene versiones posteriores.
- **Excepción:** `dashboard_admin.png` queda en 01 porque así está en la estructura de referencia, aunque es web.

## Versiones

Cada pantalla indica la versión del PRD en la que entra. Las de v1.1 y v2.0 pueden diseñarse ahora, pero se implementan después.

## Pantallas aproximadas

Estas cinco pantallas no tienen un equivalente exacto en el diseño original. Conviene revisarlas:

- **02_Control_Acceso/ingreso_manual.png**: Aproximación: no existe pantalla de ingreso manual. Usa inicio de turno con Buscar persona.
- **03_Visitantes/qr_visitante.png**: Aproximación: se muestra desde la vista del residente. Falta la vista del visitante.
- **04_Vehiculos/registro_vehiculo.png**: Aproximación: no existe pantalla de registro. Usa la lista Mis vehículos.
- **07_Notificaciones/whatsapp.png**: Aproximación: no existe pantalla exclusiva de WhatsApp. Usa Preferencias de notificación.
- **07_Notificaciones/push_notification.png**: Aproximación: no existe pantalla exclusiva de push. Usa la lista de notificaciones.

## Tabla completa

### 01_Plataforma_Base

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `login.png` | `png_iniciodesesion/screen.png` | Móvil | MVP 1.0 |  |
| `recuperacion_password.png` | `png_recuperaciondeacceso/screen.png` | Móvil | MVP 1.0 |  |
| `dashboard_admin.png` | `png_admininicio/screen.png` | Web (escritorio) | MVP 1.0 | Única pantalla web en esta carpeta, según la estructura de ejemplo. |
| `pantalla_carga.png` | `png_pantalladecarga/screen.png` | Móvil | MVP 1.0 |  |
| `seleccion_sede.png` | `png_selecciondesede/screen.png` | Móvil | MVP 1.0 | Para usuarios con varias sedes. |
| `inicio_residente.png` | `png_inicioresidente/screen.png` | Móvil | MVP 1.0 | Incluye las pestañas Empresa y Universidad. |
| `perfil_residente.png` | `png_perfilresidente/screen.png` | Móvil | MVP 1.0 |  |

### 02_Control_Acceso

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `ingreso_manual.png` | `png_iniciodeturno/screen.png` | Móvil | MVP 1.0 | Aproximación: no existe pantalla de ingreso manual. Usa inicio de turno con Buscar persona. |
| `registro_salida.png` | `png_registrarsalida/screen.png` | Móvil | MVP 1.0 |  |
| `observaciones_ingreso.png` | `png_registraringreso/screen.png` | Móvil | MVP 1.0 |  |
| `escaner_qr.png` | `png_escanerqr/screen.png` | Móvil | MVP 1.0 |  |
| `resultado_validacion.png` | `png_resultadovalidacion/screen.png` | Móvil | MVP 1.0 | Muestra acceso permitido y alerta. |
| `historial_accesos.png` | `png_historialaccesos/screen.png` | Móvil | MVP 1.0 | Historial del residente. |

### 03_Visitantes

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `crear_invitacion.png` | `png_crearinvitacion/screen.png` | Móvil | MVP 1.0 |  |
| `qr_visitante.png` | `png_invitacioncreada/screen.png` | Móvil | MVP 1.0 | Aproximación: se muestra desde la vista del residente. Falta la vista del visitante. |
| `aprobacion_remota.png` | `png_aprobarvisitante/screen.png` | Móvil | MVP 1.0 |  |
| `historial_visitantes.png` | `png_adminvisitasaccesos/screen.png` | Web (escritorio) | MVP 1.0 | Vista del administrador. |
| `visitas_hoy_vacio.png` | `png_listavacia/screen.png` | Móvil | MVP 1.0 | Estado vacío de visitas del día. |

### 04_Vehiculos

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `registro_vehiculo.png` | `png_misvehiculos/screen.png` | Móvil | MVP 1.0 | Aproximación: no existe pantalla de registro. Usa la lista Mis vehículos. |
| `ingreso_vehicular.png` | `png_ingresovehicular/screen.png` | Móvil | MVP 1.0 |  |

### 05_Paqueteria

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `registrar_paquete.png` | `png_registrarpaquete/screen.png` | Móvil | MVP 1.0 |  |
| `entrega_paquete.png` | `png_entregarpaquete/screen.png` | Móvil | MVP 1.0 |  |
| `paquetes_pendientes.png` | `png_paquetes/screen.png` | Móvil | MVP 1.0 | Lista de paquetes del vigilante. |
| `mis_paquetes.png` | `png_mispaquetes/screen.png` | Móvil | MVP 1.0 | Lista del residente. |

### 06_Novedades

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `crear_novedad.png` | `png_nuevanovedad/screen.png` | Móvil | MVP 1.0 |  |
| `seguimiento_novedad.png` | `png_adminnovedades/screen.png` | Web (escritorio) | MVP 1.0 | Vista del administrador con botón Cerrar novedad. |
| `lista_novedades.png` | `png_novedades/screen.png` | Móvil | MVP 1.0 | Lista con filtros por prioridad y estado. |

### 07_Notificaciones

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `whatsapp.png` | `png_preferenciasnotificacion/screen.png` | Móvil | MVP 1.0 | Aproximación: no existe pantalla exclusiva de WhatsApp. Usa Preferencias de notificación. |
| `push_notification.png` | `png_notificaciones/screen.png` | Móvil | MVP 1.0 | Aproximación: no existe pantalla exclusiva de push. Usa la lista de notificaciones. |

### 08_Estados_Transversales

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `sin_conexion.png` | `png_estadosinconexion/screen.png` | Móvil | MVP 1.0 |  |
| `sincronizando.png` | `png_estadosincronizando/screen.png` | Móvil | MVP 1.0 |  |
| `sincronizacion_pendientes.png` | `png_sincronizacion/screen.png` | Móvil | MVP 1.0 |  |
| `conflicto_sincronizacion.png` | `png_conflictosincronizacion/screen.png` | Móvil | MVP 1.0 |  |
| `error_sin_red.png` | `png_errordered/screen.png` | Móvil | MVP 1.0 |  |
| `confirmacion_accion_critica.png` | `png_confirmacionaccioncritica/screen.png` | Móvil | MVP 1.0 | Confirmación antes de registrar la salida. |
| `permiso_camara_denegado.png` | `png_permisocamaradenegado/screen.png` | Móvil | MVP 1.0 |  |

### 09_Web_Administracion

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `admin_usuarios.png` | `png_adminusuarios/screen.png` | Web (escritorio) | MVP 1.0 |  |
| `admin_sedes.png` | `png_adminsedes/screen.png` | Web (escritorio) | MVP 1.0 |  |
| `admin_configuracion.png` | `png_adminconfiguracion/screen.png` | Web (escritorio) | MVP 1.0 | Incluye etiquetas configurables y campos obligatorios por tipo de visitante. |
| `admin_paqueteria.png` | `png_adminpaqueteria/screen.png` | Web (escritorio) | MVP 1.0 |  |
| `admin_reportes.png` | `png_adminreportes/screen.png` | Web (escritorio) | MVP 1.0 | Incluye aviso de datos sensibles excluidos. |
| `admin_auditoria.png` | `png_adminauditoria/screen.png` | Web (escritorio) | v1.1 | Registro inmutable, solo lectura. |
| `admin_personas_interes.png` | `png_adminpersonasinteres/screen.png` | Web (escritorio) | v1.1 | Acceso restringido con aviso de consulta registrada. |
| `admin_plantillas.png` | `png_adminplantillas/screen.png` | Web (escritorio) | v1.1 | Plantillas por canal con variables. |

### 10_Web_Operador

| Archivo | Pantalla original | Plataforma | Versión | Nota |
|---|---|---|---|---|
| `operador_selector_organizacion.png` | `png_adminselectororganizacion/screen.png` | Web (escritorio) | v1.1 | Sujeto a la decisión D3. |
| `operador_sedes_cliente.png` | `png_adminsedescliente/screen.png` | Web (escritorio) | v1.1 | Sujeto a la decisión D3. |
| `operador_panel_consolidado.png` | `png_adminpanelconsolidado/screen.png` | Web (escritorio) | v2.0 | Panel consolidado multisede (HU-29). |

## Totales

- Pantallas incluidas: 47.
- Móvil: 33. Web: 14.
- MVP 1.0: 41. v1.1: 5. v2.0: 1.
