const CLAVE_ALMACENAMIENTO = "odincore-mvp-v1";
const VERSION_ALMACENAMIENTO = 1;
const CONTRASENA_DEMO = "OdinDemo26!";
const ENTIDADES = new Set([
    "sedes",
    "usuarios",
    "accesos",
    "invitaciones",
    "vehiculos",
    "paquetes",
    "novedades",
    "notificaciones",
    "solicitudesDemo"
]);

// TÍTULO: Crear la estructura local inicial de OdinCore
function crearDatosIniciales() {
    const ahora = new Date();
    const hoy = ahora.toISOString();
    const ayer = new Date(ahora.getTime() - 24 * 60 * 60 * 1000).toISOString();
    const sedePrincipal = "sede-principal";
    const sedeSecundaria = "sede-secundaria";

    return {
        version: VERSION_ALMACENAMIENTO,
        organizacion: {
            id: "organizacion-demo",
            nombre: "Grupo Meridiano S.A.S."
        },
        sedes: [
            {
                id: sedePrincipal,
                nombre: "Torre Empresarial",
                direccion: "Calle 72 # 10-07",
                estado: "Activa",
                puertas: ["Recepción principal", "Acceso vehicular"],
                areas: ["Recepción", "Ingeniería", "Contabilidad"]
            },
            {
                id: sedeSecundaria,
                nombre: "Centro Logístico Sur",
                direccion: "Avenida 68 # 19-40",
                estado: "Activa",
                puertas: ["Portería sur"],
                areas: ["Bodega", "Administración"]
            }
        ],
        usuarios: [
            {
                id: "usuario-admin",
                nombre: "Adriana Gómez",
                correo: "admin@odincore.local",
                contrasena: CONTRASENA_DEMO,
                rol: "Administrador",
                sedeId: sedePrincipal,
                unidad: "",
                estado: "Activo",
                creado: hoy
            },
            {
                id: "usuario-vigilante",
                nombre: "Carlos Méndez",
                correo: "vigilante@odincore.local",
                contrasena: CONTRASENA_DEMO,
                rol: "Vigilante",
                sedeId: sedePrincipal,
                unidad: "",
                estado: "Activo",
                creado: hoy
            },
            {
                id: "usuario-residente",
                nombre: "Valentina Ospina",
                correo: "residente@odincore.local",
                contrasena: CONTRASENA_DEMO,
                rol: "Residente",
                sedeId: sedePrincipal,
                unidad: "Torre A · 302",
                estado: "Activo",
                creado: hoy
            }
        ],
        accesos: [
            {
                id: "acceso-demo",
                sedeId: sedePrincipal,
                puerta: "Recepción principal",
                nombre: "Visitante de demostración",
                documento: "DOC-DEMO-001",
                tipoPersona: "Visitante",
                unidad: "Torre A · 302",
                observaciones: "Registro inicial de ejemplo.",
                evidencias: [],
                movimiento: "Ingreso",
                vigilanteId: "usuario-vigilante",
                fechaIngreso: hoy,
                fechaSalida: ""
            },
            {
                id: "acceso-anterior",
                sedeId: sedePrincipal,
                puerta: "Recepción principal",
                nombre: "Proveedor de demostración",
                documento: "DOC-DEMO-002",
                tipoPersona: "Proveedor",
                unidad: "Recepción",
                observaciones: "Registro de ejemplo.",
                evidencias: [],
                movimiento: "Salida",
                vigilanteId: "usuario-vigilante",
                fechaIngreso: ayer,
                fechaSalida: ayer
            }
        ],
        invitaciones: [
            {
                id: "invitacion-demo",
                sedeId: sedePrincipal,
                visitante: "Santiago Pérez",
                documento: "",
                correo: "santiago@example.test",
                anfitrion: "Valentina Ospina",
                unidad: "Torre A · 302",
                fechaVisita: hoy.slice(0, 10),
                horaVisita: "15:00",
                vigenciaHoras: 8,
                codigo: "482913",
                estado: "Pendiente de aprobación",
                creada: hoy,
                creadorId: "usuario-residente"
            }
        ],
        vehiculos: [
            {
                id: "vehiculo-demo",
                sedeId: sedePrincipal,
                placa: "ABC123",
                tipo: "Automóvil",
                color: "Azul",
                unidad: "Torre A · 302",
                propietario: "Valentina Ospina",
                estado: "Activo",
                creado: hoy
            }
        ],
        paquetes: [
            {
                id: "paquete-demo",
                sedeId: sedePrincipal,
                destinatario: "Valentina Ospina",
                unidad: "Torre A · 302",
                remitente: "Mensajería de demostración",
                descripcion: "Sobre de ejemplo",
                estado: "Por recoger",
                recibidoPorId: "usuario-vigilante",
                fechaRecepcion: hoy,
                fechaEntrega: "",
                receptor: "",
                documentoReceptor: "",
                evidencias: []
            }
        ],
        novedades: [
            {
                id: "novedad-demo",
                sedeId: sedePrincipal,
                titulo: "Lector QR peatonal",
                tipo: "Incidente",
                prioridad: "Alta",
                estado: "Abierta",
                puerta: "Recepción principal",
                descripcion: "Registro de ejemplo para mostrar el seguimiento de novedades.",
                creadorId: "usuario-vigilante",
                creada: hoy,
                evidencias: []
            }
        ],
        notificaciones: [
            {
                id: "notificacion-demo",
                sedeId: sedePrincipal,
                destinatario: "Valentina Ospina",
                canal: "WhatsApp",
                asunto: "Paquete recibido",
                estado: "Pendiente de proveedor",
                fecha: hoy,
                origen: "paquete-demo"
            }
        ],
        solicitudesDemo: [],
        auditoria: [],
        sesion: null
    };
}

// TÍTULO: Leer el almacén local y validar su versión
function leerAlmacenamiento() {
    let texto;
    try {
        texto = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    } catch (error) {
        throw new Error("El navegador no permitió leer localStorage. Habilita el almacenamiento para usar OdinCore.");
    }

    if (texto === null) return null;

    let datos;
    try {
        datos = JSON.parse(texto);
    } catch (error) {
        throw new Error("Los datos guardados de OdinCore no se pueden leer. No se modificaron ni borraron.");
    }

    if (!datos || datos.version !== VERSION_ALMACENAMIENTO) {
        throw new Error("La versión de los datos locales no es compatible con esta versión de OdinCore.");
    }

    return datos;
}

// TÍTULO: Guardar los datos y avisar si se excede el almacenamiento del navegador
function escribirAlmacenamiento(datos) {
    try {
        localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(datos));
    } catch (error) {
        if (error && (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED")) {
            throw new Error("Se agotó el espacio local. Exporta o elimina evidencias antes de guardar más datos.");
        }
        throw new Error("No fue posible guardar los datos en este dispositivo.");
    }
}

// TÍTULO: Inicializar el almacén sin reemplazar los datos existentes
export function inicializarAlmacenamiento() {
    const datos = leerAlmacenamiento();
    if (datos) return datos;
    const iniciales = crearDatosIniciales();
    escribirAlmacenamiento(iniciales);
    return iniciales;
}

// TÍTULO: Obtener una copia de los datos visibles para la aplicación
export function obtenerDatosAplicacion() {
    const datos = leerAlmacenamiento() || crearDatosIniciales();
    const usuarios = datos.usuarios.map(({ contrasena, ...usuario }) => usuario);
    return { ...datos, usuarios };
}

// TÍTULO: Obtener la cuenta de la sesión local activa
export function obtenerSesion() {
    const datos = leerAlmacenamiento();
    if (!datos || !datos.sesion) return null;
    const usuario = datos.usuarios.find((elemento) => elemento.id === datos.sesion.usuarioId);
    if (!usuario || usuario.estado !== "Activo") return null;
    const { contrasena, ...usuarioSeguro } = usuario;
    return { ...usuarioSeguro, sedeSeleccionada: datos.sesion.sedeSeleccionada };
}

// TÍTULO: Validar el acceso de demostración guardado en este dispositivo
export function iniciarSesionLocal(correo, contrasena) {
    const datos = leerAlmacenamiento();
    const usuario = datos.usuarios.find((elemento) =>
        elemento.correo.toLowerCase() === correo.trim().toLowerCase()
        && elemento.contrasena === contrasena
    );

    if (!usuario || usuario.estado !== "Activo") {
        throw new Error("Correo o contraseña incorrectos, o cuenta inactiva.");
    }

    datos.sesion = { usuarioId: usuario.id, sedeSeleccionada: usuario.sedeId, iniciada: new Date().toISOString() };
    agregarAuditoria(datos, usuario.id, "Inicio de sesión", "sesion", usuario.id, usuario.sedeId);
    escribirAlmacenamiento(datos);
    const { contrasena: clavePrivada, ...usuarioSeguro } = usuario;
    return { ...usuarioSeguro, sedeSeleccionada: datos.sesion.sedeSeleccionada };
}

// TÍTULO: Cerrar la sesión local sin borrar los registros guardados
export function cerrarSesionLocal() {
    const datos = leerAlmacenamiento();
    datos.sesion = null;
    escribirAlmacenamiento(datos);
}

// TÍTULO: Cambiar la sede activa de la sesión del administrador
export function cambiarSedeActiva(sedeId) {
    const datos = leerAlmacenamiento();
    if (!datos.sedes.some((sede) => sede.id === sedeId)) {
        throw new Error("La sede seleccionada ya no existe.");
    }
    if (!datos.sesion) throw new Error("Inicia sesión para cambiar de sede.");
    datos.sesion.sedeSeleccionada = sedeId;
    escribirAlmacenamiento(datos);
}

// TÍTULO: Registrar cada escritura para la trazabilidad del MVP
function agregarAuditoria(datos, actorId, accion, entidad, registroId, sedeId) {
    datos.auditoria.unshift({
        id: crearId("auditoria"),
        actorId: actorId || "prospecto",
        accion,
        entidad,
        registroId,
        sedeId: sedeId || "",
        fecha: new Date().toISOString()
    });
    datos.auditoria = datos.auditoria.slice(0, 500);
}

// TÍTULO: Crear identificadores locales para los registros
function crearId(prefijo) {
    const aleatorio = globalThis.crypto?.randomUUID
        ? globalThis.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    return `${prefijo}-${aleatorio}`;
}

// TÍTULO: Guardar un registro y generar su evento de auditoría
export function guardarRegistro(entidad, registro, actorId) {
    if (!ENTIDADES.has(entidad)) throw new Error("El módulo solicitado no existe.");
    const datos = leerAlmacenamiento();
    const registros = datos[entidad];
    if (!Array.isArray(registros)) throw new Error("No se encontró el listado local solicitado.");

    const existente = registro.id ? registros.findIndex((elemento) => elemento.id === registro.id) : -1;
    const anterior = existente >= 0 ? registros[existente] : null;
    const guardado = {
        ...anterior,
        ...registro,
        id: anterior ? anterior.id : registro.id || crearId(entidad.slice(0, -1)),
        creado: anterior?.creado || registro.creado || new Date().toISOString(),
        actualizado: new Date().toISOString()
    };

    if (existente >= 0) registros[existente] = guardado;
    else registros.unshift(guardado);

    agregarAuditoria(
        datos,
        actorId,
        anterior ? "Actualización" : "Creación",
        entidad,
        guardado.id,
        guardado.sedeId
    );
    escribirAlmacenamiento(datos);
    return guardado;
}

// TÍTULO: Eliminar un registro y dejar trazabilidad de la acción
export function eliminarRegistro(entidad, registroId, actorId) {
    if (!ENTIDADES.has(entidad)) throw new Error("El módulo solicitado no existe.");
    const datos = leerAlmacenamiento();
    const posicion = datos[entidad].findIndex((registro) => registro.id === registroId);
    if (posicion < 0) throw new Error("No se encontró el registro que intentas eliminar.");
    const [eliminado] = datos[entidad].splice(posicion, 1);
    agregarAuditoria(datos, actorId, "Eliminación", entidad, registroId, eliminado.sedeId);
    escribirAlmacenamiento(datos);
}

// TÍTULO: Guardar una solicitud de demo junto con su consentimiento
export function guardarSolicitudDemo(solicitud) {
    const datos = leerAlmacenamiento();
    const guardada = {
        ...solicitud,
        id: crearId("demo"),
        fecha: new Date().toISOString(),
        versionAviso: "1.0",
        origen: "Sitio web OdinCore",
        estado: "Nueva"
    };
    datos.solicitudesDemo.unshift(guardada);
    agregarAuditoria(datos, "prospecto", "Solicitud de demo", "solicitudesDemo", guardada.id, "");
    escribirAlmacenamiento(datos);
    return guardada;
}

// TÍTULO: Actualizar el nombre de la organización local y auditar el cambio
export function guardarOrganizacion(nombre, actorId) {
    const limpio = nombre.trim();
    if (!limpio) throw new Error("El nombre de la organización es obligatorio.");
    const datos = leerAlmacenamiento();
    const anterior = datos.organizacion.nombre;
    datos.organizacion.nombre = limpio;
    agregarAuditoria(datos, actorId, "Actualización", "organizacion", datos.organizacion.id, "");
    escribirAlmacenamiento(datos);
    return { anterior, nombre: limpio };
}

// TÍTULO: Crear una notificación local pendiente de integración
export function registrarNotificacion(notificacion, actorId) {
    return guardarRegistro("notificaciones", {
        ...notificacion,
        estado: "Pendiente de proveedor",
        fecha: new Date().toISOString()
    }, actorId);
}
