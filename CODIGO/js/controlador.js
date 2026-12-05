import {
    cambiarSedeActiva,
    cerrarSesionLocal,
    eliminarRegistro,
    guardarOrganizacion,
    guardarRegistro,
    guardarSolicitudDemo,
    iniciarSesionLocal,
    inicializarAlmacenamiento,
    obtenerDatosAplicacion,
    obtenerSesion,
    registrarNotificacion
} from "./api.js";
import { escaparHTML, fechaLegible, nombreVista, registrosVisibles, renderizarNavegacion, renderizarVista, tablaReporte } from "./vistas.js";

const formularioDemo = document.querySelector("#formulario-demo");
const formularioSesion = document.querySelector("#formulario-sesion");
const dialogoSesion = document.querySelector("#dialogo-sesion");
const dialogoEntrega = document.querySelector("#dialogo-entrega");
const formularioEntrega = document.querySelector("#formulario-entrega");
const mensajeDemo = document.querySelector("#mensaje-demo");
const mensajeSesion = document.querySelector("#mensaje-sesion");
const mensajeGlobal = document.querySelector("#mensaje-global");
const sitioPublico = document.querySelector("#sitio-publico");
const aplicacionMvp = document.querySelector("#aplicacion-mvp");
const navegacionPublica = document.querySelector("#navegacion-principal");
const botonMenuPublico = document.querySelector(".boton-menu");
const contenidoAplicacion = document.querySelector("#contenido-aplicacion");
const navegacionAplicacion = document.querySelector("#navegacion-aplicacion");
const botonMenuAplicacion = document.querySelector("#boton-menu-aplicacion");
let vistaActual = "inicio";
let temporizadorMensaje;

const modulosPorRol = {
    Administrador: ["inicio", "sedes", "usuarios", "accesos", "visitantes", "vehiculos", "paquetes", "novedades", "notificaciones", "reportes", "configuracion"],
    Vigilante: ["inicio", "accesos", "visitantes", "vehiculos", "paquetes", "novedades", "notificaciones"],
    Residente: ["inicio", "visitantes", "vehiculos", "paquetes", "notificaciones"]
};

// TÍTULO: Mostrar mensajes accesibles en los formularios
function mostrarMensaje(elemento, texto, esExito = false) {
    elemento.textContent = texto;
    elemento.classList.toggle("mensaje-exito", esExito);
}

// TÍTULO: Avisar errores o confirmaciones sin perder el contexto de la vista
function mostrarAvisoAplicacion(texto, esError = false) {
    clearTimeout(temporizadorMensaje);
    mensajeGlobal.textContent = texto;
    mensajeGlobal.classList.toggle("mensaje-global-error", esError);
    mensajeGlobal.hidden = false;
    temporizadorMensaje = setTimeout(() => {
        mensajeGlobal.hidden = true;
    }, esError ? 7000 : 4000);
}

// TÍTULO: Validar campos y comunicar errores junto a cada control
function validarFormulario(formulario) {
    let formularioValido = true;

    formulario.querySelectorAll("input, select, textarea").forEach((campo) => {
        if (campo.type === "file") return;
        const contenedor = campo.closest(".campo-formulario");
        const mensajeError = contenedor?.querySelector(".error-campo")
            || formulario.querySelector(`#error-${campo.name}`);
        const campoValido = campo.checkValidity();

        campo.setAttribute("aria-invalid", String(!campoValido));
        if (mensajeError) mensajeError.textContent = campoValido ? "" : campo.validationMessage;
        if (!campoValido) formularioValido = false;
    });

    if (!formularioValido) formulario.querySelector('[aria-invalid="true"]')?.focus();
    return formularioValido;
}

// TÍTULO: Mantener actualizados los errores al editar los campos
function conectarValidacionEnLinea(formulario) {
    formulario.querySelectorAll("input, select, textarea").forEach((campo) => {
        const limpiarError = () => {
            if (!campo.checkValidity()) return;
            campo.setAttribute("aria-invalid", "false");
            const mensajeError = campo.closest(".campo-formulario")?.querySelector(".error-campo")
                || formulario.querySelector(`#error-${campo.name}`);
            if (mensajeError) mensajeError.textContent = "";
        };
        campo.addEventListener("input", limpiarError);
        campo.addEventListener("change", limpiarError);
    });
}

// TÍTULO: Abrir el acceso local de demostración
function abrirInicioSesion() {
    if (!dialogoSesion.open) dialogoSesion.showModal();
    formularioSesion.elements.correo.focus();
}

// TÍTULO: Configurar las acciones del diálogo de inicio de sesión
function configurarDialogoSesion() {
    document.querySelectorAll(".boton-abrir-sesion").forEach((boton) => {
        boton.addEventListener("click", abrirInicioSesion);
    });

    dialogoSesion.querySelector(".boton-cerrar").addEventListener("click", () => dialogoSesion.close());
    dialogoSesion.addEventListener("click", (evento) => {
        if (evento.target === dialogoSesion) dialogoSesion.close();
    });
    dialogoSesion.querySelector(".enlace-ir-demo").addEventListener("click", () => dialogoSesion.close());
}

// TÍTULO: Validar acceso contra las cuentas de prueba almacenadas localmente
function enviarInicioSesion(evento) {
    evento.preventDefault();
    mostrarMensaje(mensajeSesion, "");

    if (!validarFormulario(formularioSesion)) {
        mostrarMensaje(mensajeSesion, "Revisa los campos indicados antes de continuar.");
        return;
    }

    try {
        const usuario = iniciarSesionLocal(
            formularioSesion.elements.correo.value,
            formularioSesion.elements.contrasena.value
        );
        formularioSesion.reset();
        dialogoSesion.close();
        vistaActual = "inicio";
        mostrarAplicacion(usuario);
    } catch (error) {
        mostrarMensaje(mensajeSesion, error.message);
    }
}

// TÍTULO: Preparar y guardar la solicitud local de demo antes de abrir el correo
function enviarSolicitudDemo(evento) {
    evento.preventDefault();
    mostrarMensaje(mensajeDemo, "");

    if (!validarFormulario(formularioDemo)) {
        mostrarMensaje(mensajeDemo, "Completa los campos obligatorios y autoriza el tratamiento de datos.");
        return;
    }

    const datos = new FormData(formularioDemo);
    const solicitud = {
        nombre: datos.get("nombre").trim(),
        organizacion: datos.get("organizacion").trim(),
        tipoOrganizacion: datos.get("tipoOrganizacion"),
        ingresosDiarios: datos.get("ingresosDiarios"),
        correo: datos.get("correo").trim(),
        telefono: datos.get("telefono").trim(),
        consentimiento: datos.get("consentimiento") === "on",
        fechaConsentimiento: new Date().toISOString()
    };

    try {
        guardarSolicitudDemo(solicitud);
        window.location.href = prepararCorreoDemo(solicitud);
        mostrarMensaje(mensajeDemo, "La solicitud se guardó en este dispositivo y quedó preparada en tu aplicación de correo. Pulsa Enviar para compartirla.", true);
        formularioDemo.reset();
    } catch (error) {
        mostrarMensaje(mensajeDemo, error.message);
    }
}

// TÍTULO: Preparar un correo sin enviar datos a un proveedor externo
function prepararCorreoDemo(solicitud) {
    const asunto = `Solicitud de demo OdinCore - ${solicitud.organizacion}`;
    const cuerpo = [
        "Nueva solicitud de demostración de OdinCore",
        "",
        `Nombre: ${solicitud.nombre}`,
        `Organización: ${solicitud.organizacion}`,
        `Tipo de organización: ${solicitud.tipoOrganizacion}`,
        `Ingresos diarios aproximados: ${solicitud.ingresosDiarios}`,
        `Correo: ${solicitud.correo}`,
        `Teléfono: ${solicitud.telefono || "No informado"}`,
        `Consentimiento: ${solicitud.consentimiento ? "Autorizado" : "No autorizado"}`,
        "Versión del aviso de privacidad: 1.0",
        `Fecha: ${solicitud.fechaConsentimiento}`,
        "Canal de origen: Sitio web OdinCore"
    ].join("\n");
    return `mailto:odincore.app@gmail.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
}

// TÍTULO: Filtrar soluciones de la página pública por organización
function configurarFiltrosSoluciones() {
    const botonesFiltro = document.querySelectorAll(".filtro-solucion");
    const tarjetasSolucion = document.querySelectorAll(".tarjeta-solucion");

    botonesFiltro.forEach((boton) => {
        boton.addEventListener("click", () => {
            const filtro = boton.dataset.filtro;
            botonesFiltro.forEach((elemento) => {
                const seleccionado = elemento === boton;
                elemento.classList.toggle("filtro-activo", seleccionado);
                elemento.setAttribute("aria-pressed", String(seleccionado));
            });
            tarjetasSolucion.forEach((tarjeta) => {
                tarjeta.hidden = filtro !== "todas" && tarjeta.dataset.tipo !== filtro;
            });
        });
    });

    document.querySelectorAll("[data-seleccion-organizacion]").forEach((enlace) => {
        enlace.addEventListener("click", () => {
            formularioDemo.elements.tipoOrganizacion.value = enlace.dataset.seleccionOrganizacion;
        });
    });
}

// TÍTULO: Abrir y cerrar la navegación pública en pantallas pequeñas
function configurarNavegacionPublica() {
    botonMenuPublico.addEventListener("click", () => {
        const menuAbierto = botonMenuPublico.getAttribute("aria-expanded") !== "true";
        botonMenuPublico.setAttribute("aria-expanded", String(menuAbierto));
        botonMenuPublico.setAttribute("aria-label", menuAbierto ? "Cerrar menú" : "Abrir menú");
        navegacionPublica.classList.toggle("navegacion-abierta", menuAbierto);
    });

    navegacionPublica.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", () => {
            navegacionPublica.classList.remove("navegacion-abierta");
            botonMenuPublico.setAttribute("aria-expanded", "false");
            botonMenuPublico.setAttribute("aria-label", "Abrir menú");
        });
    });
}

// TÍTULO: Mostrar la aplicación local para una cuenta con sesión activa
function mostrarAplicacion(usuario = obtenerSesion()) {
    if (!usuario) {
        sitioPublico.hidden = false;
        aplicacionMvp.hidden = true;
        return;
    }

    sitioPublico.hidden = true;
    aplicacionMvp.hidden = false;
    document.querySelector("#nombre-organizacion-aplicacion").textContent = obtenerDatosAplicacion().organizacion.nombre;
    document.querySelector("#nombre-usuario-aplicacion").textContent = usuario.nombre;
    document.querySelector("#rol-usuario-aplicacion").textContent = usuario.rol;
    document.querySelector("#contenedor-selector-sede").hidden = usuario.rol !== "Administrador";
    actualizarSelectorSede(usuario);
    actualizarEstadoConexion();
    renderizarContenidoAplicacion(usuario);
}

// TÍTULO: Actualizar el selector y el encabezado de la sede activa
function actualizarSelectorSede(usuario) {
    const datos = obtenerDatosAplicacion();
    const selector = document.querySelector("#selector-sede");
    const sedeActual = datos.sedes.find((sede) => sede.id === usuario.sedeSeleccionada)
        || datos.sedes.find((sede) => sede.id === usuario.sedeId);

    if (usuario.rol === "Administrador") {
        selector.innerHTML = datos.sedes.map((sede) =>
            `<option value="${escaparHTML(sede.id)}">${escaparHTML(sede.nombre)}</option>`
        ).join("");
        selector.value = sedeActual?.id || "";
        document.querySelector("#sede-usuario-aplicacion").textContent = "";
    } else {
        document.querySelector("#sede-usuario-aplicacion").textContent = sedeActual?.nombre || "Sin sede asignada";
    }
}

// TÍTULO: Mostrar el estado local y de conectividad del navegador
function actualizarEstadoConexion() {
    const estado = document.querySelector(".estado-local");
    if (!estado) return;
    estado.innerHTML = navigator.onLine
        ? `<span aria-hidden="true">●</span> Modo local`
        : `<span aria-hidden="true">●</span> Sin conexión · local`;
}

// TÍTULO: Renderizar navegación y vista del rol conectado
function renderizarContenidoAplicacion(usuario = obtenerSesion()) {
    if (!usuario) return;
    const permitidas = modulosPorRol[usuario.rol] || ["inicio"];
    if (!permitidas.includes(vistaActual)) vistaActual = "inicio";

    const datos = obtenerDatosAplicacion();
    const sede = datos.sedes.find((elemento) => elemento.id === usuario.sedeSeleccionada)
        || datos.sedes.find((elemento) => elemento.id === usuario.sedeId);
    navegacionAplicacion.innerHTML = renderizarNavegacion(usuario.rol, vistaActual);
    contenidoAplicacion.innerHTML = renderizarVista(vistaActual, {
        datos,
        usuario,
        sede,
        sedeId: sede?.id || ""
    });
    document.querySelector("#ruta-aplicacion").textContent = `OdinCore / ${nombreVista(vistaActual)}`;
    contenidoAplicacion.setAttribute("aria-label", nombreVista(vistaActual));
}

// TÍTULO: Cambiar entre módulos sin recargar la página
function cambiarVista(vista) {
    const usuario = obtenerSesion();
    if (!usuario || !(modulosPorRol[usuario.rol] || []).includes(vista)) return;
    vistaActual = vista;
    renderizarContenidoAplicacion(usuario);
    contenidoAplicacion.focus({ preventScroll: true });
    document.querySelector(".barra-lateral").classList.remove("barra-lateral-abierta");
    botonMenuAplicacion.setAttribute("aria-expanded", "false");
}

// TÍTULO: Procesar los botones del menú y las acciones de cada módulo
async function procesarClicAplicacion(evento) {
    const botonVista = evento.target.closest("[data-vista]");
    if (botonVista) {
        cambiarVista(botonVista.dataset.vista);
        return;
    }

    const boton = evento.target.closest("[data-accion]");
    if (!boton) return;
    const accion = boton.dataset.accion;
    const id = boton.dataset.id;
    const usuario = obtenerSesion();
    if (!usuario) return;

    try {
        if (accion.startsWith("mostrar-formulario-") || accion === "ir-formulario-acceso") {
            mostrarFormularioModulo(accion);
        } else if (accion.startsWith("ocultar-formulario-")) {
            mostrarFormularioModulo(accion.replace("ocultar-formulario-", "mostrar-formulario-"), false);
        } else if (accion === "editar-sede") {
            editarSede(id);
        } else if (accion === "cambiar-estado-sede") {
            cambiarEstadoSede(id, usuario);
        } else if (accion === "editar-usuario") {
            editarUsuario(id);
        } else if (accion === "eliminar-usuario") {
            eliminarUsuario(id, usuario);
        } else if (accion === "registrar-salida") {
            registrarSalida(id, usuario);
        } else if (accion === "aprobar-invitacion" || accion === "rechazar-invitacion") {
            responderInvitacion(id, accion, usuario);
        } else if (accion === "verificar-invitacion") {
            verificarInvitacion(id, usuario);
        } else if (accion === "ingreso-visitante") {
            registrarIngresoVisitante(id, usuario);
        } else if (accion === "ingreso-vehiculo") {
            registrarIngresoVehiculo(id, usuario);
        } else if (accion === "entregar-paquete") {
            abrirDialogoEntrega(id);
        } else if (accion === "seguir-novedad" || accion === "cerrar-novedad") {
            cambiarEstadoNovedad(id, accion, usuario);
        } else if (accion === "exportar-csv") {
            exportarReporteCSV();
        } else if (accion === "imprimir-reporte") {
            window.print();
        }
    } catch (error) {
        mostrarAvisoAplicacion(error.message, true);
    }
}

// TÍTULO: Mostrar u ocultar un formulario contextual
function mostrarFormularioModulo(accion, mostrar = true) {
    const modulo = accion === "ir-formulario-acceso" ? "acceso" : accion.replace("mostrar-formulario-", "");
    const panel = document.querySelector(`#panel-formulario-${modulo}`);
    if (!panel) return;
    panel.hidden = !mostrar;
    if (mostrar) panel.querySelector("input:not([type=hidden]), select, textarea")?.focus();
}

// TÍTULO: Abrir un formulario de sede con sus datos actuales
function editarSede(id) {
    const datos = obtenerDatosAplicacion();
    const sede = datos.sedes.find((elemento) => elemento.id === id);
    const formulario = document.querySelector('[data-formulario="sede"]');
    if (!sede || !formulario) return;
    formulario.elements.id.value = sede.id;
    formulario.elements.nombre.value = sede.nombre;
    formulario.elements.direccion.value = sede.direccion;
    formulario.elements.puertas.value = (sede.puertas || []).join(", ");
    formulario.elements.areas.value = (sede.areas || []).join(", ");
    document.querySelector("#panel-formulario-sede").hidden = false;
    formulario.elements.nombre.focus();
}

// TÍTULO: Cambiar el estado de una sede sin eliminar su historial
function cambiarEstadoSede(id, usuario) {
    const sede = obtenerDatosAplicacion().sedes.find((elemento) => elemento.id === id);
    if (!sede) throw new Error("No se encontró la sede.");
    guardarRegistro("sedes", { ...sede, estado: sede.estado === "Activa" ? "Inactiva" : "Activa" }, usuario.id);
    actualizarVistaConAviso("Estado de sede actualizado.");
}

// TÍTULO: Rellenar el formulario para editar un usuario local
function editarUsuario(id) {
    const usuario = obtenerDatosAplicacion().usuarios.find((elemento) => elemento.id === id);
    const formulario = document.querySelector('[data-formulario="usuario"]');
    if (!usuario || !formulario) return;
    for (const campo of ["id", "nombre", "correo", "rol", "sedeId", "unidad", "estado"]) {
        formulario.elements[campo].value = usuario[campo] || "";
    }
    document.querySelector("#panel-formulario-usuario").hidden = false;
    formulario.elements.nombre.focus();
}

// TÍTULO: Eliminar un usuario con confirmación y sin borrar la cuenta actual
function eliminarUsuario(id, usuario) {
    if (id === usuario.id) throw new Error("No puedes eliminar la cuenta con la que iniciaste sesión.");
    if (!window.confirm("¿Eliminar este usuario de los datos locales? Esta acción no se puede deshacer.")) return;
    eliminarRegistro("usuarios", id, usuario.id);
    actualizarVistaConAviso("Usuario eliminado del almacenamiento local.");
}

// TÍTULO: Completar la salida de una persona con registro abierto
function registrarSalida(id, usuario) {
    const acceso = obtenerDatosAplicacion().accesos.find((elemento) => elemento.id === id);
    if (!acceso || acceso.fechaSalida) throw new Error("El movimiento ya fue cerrado o no existe.");
    guardarRegistro("accesos", { ...acceso, movimiento: "Salida", fechaSalida: new Date().toISOString() }, usuario.id);
    actualizarVistaConAviso("Salida registrada localmente.");
}

// TÍTULO: Registrar la decisión del residente sobre una invitación
function responderInvitacion(id, accion, usuario) {
    const invitacion = obtenerDatosAplicacion().invitaciones.find((elemento) => elemento.id === id);
    if (!invitacion || invitacion.estado !== "Pendiente de aprobación") {
        throw new Error("La solicitud ya fue atendida o no existe.");
    }
    const aprobada = accion === "aprobar-invitacion";
    guardarRegistro("invitaciones", {
        ...invitacion,
        estado: aprobada ? "Aprobada" : "Rechazada",
        respondidaPor: usuario.nombre,
        fechaRespuesta: new Date().toISOString()
    }, usuario.id);
    registrarNotificacion({
        sedeId: invitacion.sedeId,
        destinatario: invitacion.anfitrion,
        canal: "Notificación local",
        asunto: `Visitante ${aprobada ? "aprobado" : "rechazado"}: ${invitacion.visitante}`,
        origen: invitacion.id
    }, usuario.id);
    actualizarVistaConAviso(aprobada ? "Visita aprobada." : "Visita rechazada.");
}

// TÍTULO: Validar el código local antes de habilitar una invitación
function verificarInvitacion(id, usuario) {
    const invitacion = obtenerDatosAplicacion().invitaciones.find((elemento) => elemento.id === id);
    if (!invitacion || invitacion.estado !== "Pendiente de verificación") {
        throw new Error("La invitación no está pendiente de verificación.");
    }
    if (invitacion.vence && new Date(invitacion.vence) < new Date()) {
        guardarRegistro("invitaciones", { ...invitacion, estado: "Expirada" }, usuario.id);
        actualizarVistaConAviso("La invitación venció.", true);
        return;
    }
    const codigo = window.prompt(`Ingresa el código de seis dígitos entregado al visitante.\nCódigo local de demostración: ${invitacion.codigo}`);
    if (codigo === null) return;
    if (codigo.trim() !== invitacion.codigo) throw new Error("El código no coincide. No se emitió el acceso.");
    guardarRegistro("invitaciones", { ...invitacion, estado: "Verificada", verificada: new Date().toISOString() }, usuario.id);
    actualizarVistaConAviso("Identidad verificada. Código habilitado para la llegada.");
}

// TÍTULO: Registrar el ingreso de una invitación verificada una sola vez
function registrarIngresoVisitante(id, usuario) {
    const datos = obtenerDatosAplicacion();
    const invitacion = datos.invitaciones.find((elemento) => elemento.id === id);
    if (!invitacion || !["Verificada", "Aprobada"].includes(invitacion.estado)) {
        throw new Error("Verifica o aprueba la invitación antes de registrar el ingreso.");
    }
    if (invitacion.vence && new Date(invitacion.vence) < new Date()) {
        guardarRegistro("invitaciones", { ...invitacion, estado: "Expirada" }, usuario.id);
        actualizarVistaConAviso("La invitación venció y no se registró el ingreso.", true);
        return;
    }
    if (invitacion.estado === "Ingresó") throw new Error("Este código ya fue utilizado.");

    guardarRegistro("accesos", {
        sedeId: invitacion.sedeId,
        puerta: datos.sedes.find((sede) => sede.id === invitacion.sedeId)?.puertas?.[0] || "Recepción principal",
        nombre: invitacion.visitante,
        documento: invitacion.codigo,
        tipoPersona: "Visitante",
        unidad: invitacion.unidad,
        observaciones: `Invitación de ${invitacion.anfitrion}.`,
        evidencias: [],
        movimiento: "Ingreso",
        vigilanteId: usuario.id,
        fechaIngreso: new Date().toISOString(),
        fechaSalida: ""
    }, usuario.id);
    guardarRegistro("invitaciones", { ...invitacion, estado: "Ingresó", usado: new Date().toISOString() }, usuario.id);
    actualizarVistaConAviso("Ingreso de visitante registrado.");
}

// TÍTULO: Registrar un ingreso vehicular asociado a la placa
function registrarIngresoVehiculo(id, usuario) {
    const datos = obtenerDatosAplicacion();
    const vehiculo = datos.vehiculos.find((elemento) => elemento.id === id);
    if (!vehiculo) throw new Error("No se encontró el vehículo.");
    guardarRegistro("accesos", {
        sedeId: vehiculo.sedeId,
        puerta: datos.sedes.find((sede) => sede.id === vehiculo.sedeId)?.puertas?.find((puerta) => puerta.toLowerCase().includes("vehicular")) || "Acceso vehicular",
        nombre: vehiculo.propietario,
        documento: vehiculo.placa,
        tipoPersona: "Vehículo",
        unidad: vehiculo.unidad,
        observaciones: `Ingreso vehicular · ${vehiculo.tipo} ${vehiculo.color}.`,
        evidencias: [],
        movimiento: "Ingreso",
        vigilanteId: usuario.id,
        fechaIngreso: new Date().toISOString(),
        fechaSalida: ""
    }, usuario.id);
    actualizarVistaConAviso(`Ingreso de ${vehiculo.placa} registrado.`);
}

// TÍTULO: Abrir el formulario de confirmación de entrega y evidencias
function abrirDialogoEntrega(id) {
    const paquete = obtenerDatosAplicacion().paquetes.find((elemento) => elemento.id === id);
    if (!paquete || paquete.estado !== "Por recoger") throw new Error("El paquete ya fue entregado o no existe.");
    formularioEntrega.reset();
    formularioEntrega.elements.paqueteId.value = paquete.id;
    formularioEntrega.elements.receptor.value = obtenerSesion()?.nombre || "";
    document.querySelector("#mensaje-entrega").textContent = "";
    dialogoEntrega.showModal();
    formularioEntrega.elements.receptor.focus();
}

// TÍTULO: Guardar la entrega con receptor, documento, fecha y foto
async function enviarEntregaPaquete(evento) {
    evento.preventDefault();
    if (!formularioEntrega.reportValidity()) return;
    const usuario = obtenerSesion();
    const paquete = obtenerDatosAplicacion().paquetes.find((elemento) =>
        elemento.id === formularioEntrega.elements.paqueteId.value
    );
    if (!paquete || paquete.estado !== "Por recoger") {
        mostrarMensaje(document.querySelector("#mensaje-entrega"), "El paquete ya fue entregado o no existe.");
        return;
    }

    const boton = formularioEntrega.querySelector('[type="submit"]');
    boton.disabled = true;
    boton.textContent = "Guardando...";
    try {
        const evidencias = await comprimirEvidencias(formularioEntrega.elements.evidencias.files, 1);
        guardarRegistro("paquetes", {
            ...paquete,
            estado: "Entregado",
            receptor: formularioEntrega.elements.receptor.value.trim(),
            documentoReceptor: formularioEntrega.elements.documentoReceptor.value.trim(),
            fechaEntrega: new Date().toISOString(),
            entregadoPorId: usuario.id,
            evidenciasEntrega: evidencias
        }, usuario.id);
        registrarNotificacion({
            sedeId: paquete.sedeId,
            destinatario: paquete.destinatario,
            canal: "Notificación local",
            asunto: `Entrega confirmada: ${paquete.descripcion || "paquete"}`,
            origen: paquete.id
        }, usuario.id);
        dialogoEntrega.close();
        actualizarVistaConAviso("Entrega confirmada con receptor, documento y fotografía.");
    } catch (error) {
        mostrarMensaje(document.querySelector("#mensaje-entrega"), error.message);
    } finally {
        boton.disabled = false;
        boton.textContent = "Guardar entrega";
    }
}

// TÍTULO: Avanzar o cerrar el seguimiento de una novedad
function cambiarEstadoNovedad(id, accion, usuario) {
    const novedad = obtenerDatosAplicacion().novedades.find((elemento) => elemento.id === id);
    if (!novedad || novedad.estado === "Cerrada") throw new Error("La novedad ya está cerrada o no existe.");
    const estado = accion === "cerrar-novedad" ? "Cerrada" : "En seguimiento";
    guardarRegistro("novedades", {
        ...novedad,
        estado,
        cerrada: estado === "Cerrada" ? new Date().toISOString() : ""
    }, usuario.id);
    actualizarVistaConAviso(`Novedad marcada como ${estado.toLowerCase()}.`);
}

// TÍTULO: Procesar formularios de los módulos del MVP
async function enviarFormularioModulo(evento) {
    const formulario = evento.target.closest("[data-formulario]");
    if (!formulario) return;
    evento.preventDefault();
    if (!formulario.reportValidity()) return;

    const usuario = obtenerSesion();
    if (!usuario) return;
    const tipo = formulario.dataset.formulario;
    const valores = Object.fromEntries(new FormData(formulario).entries());

    try {
        if (tipo === "sede") guardarSede(valores, usuario);
        else if (tipo === "usuario") guardarUsuario(valores, usuario);
        else if (tipo === "organizacion") {
            guardarOrganizacion(valores.nombre, usuario.id);
            actualizarVistaConAviso("Nombre de la organización actualizado localmente.");
        }
        else if (tipo === "acceso") await guardarAcceso(valores, formulario, usuario);
        else if (tipo === "invitacion") guardarInvitacion(valores, usuario);
        else if (tipo === "vehiculo") guardarVehiculo(valores, usuario);
        else if (tipo === "paquete") await guardarPaquete(valores, formulario, usuario);
        else if (tipo === "novedad") await guardarNovedad(valores, formulario, usuario);
    } catch (error) {
        mostrarAvisoAplicacion(error.message, true);
    }
}

// TÍTULO: Crear o actualizar una sede y registrar sus accesos configurados
function guardarSede(valores, usuario) {
    const nombre = valores.nombre.trim();
    const sedes = obtenerDatosAplicacion().sedes;
    const existente = sedes.some((sede) =>
        sede.nombre.toLowerCase() === nombre.toLowerCase() && sede.id !== valores.id
    );
    if (existente) throw new Error("Ya existe una sede con ese nombre.");
    const estadoActual = sedes.find((sede) => sede.id === valores.id)?.estado;
    guardarRegistro("sedes", {
        id: valores.id || undefined,
        nombre,
        direccion: valores.direccion.trim(),
        puertas: dividirLista(valores.puertas),
        areas: dividirLista(valores.areas),
        estado: estadoActual || "Activa"
    }, usuario.id);
    actualizarVistaConAviso("Sede guardada en este dispositivo.");
}

// TÍTULO: Crear o actualizar una cuenta con rol y sede asignada
function guardarUsuario(valores, usuario) {
    const datos = obtenerDatosAplicacion();
    const correo = valores.correo.trim().toLowerCase();
    const existente = datos.usuarios.find((cuenta) =>
        cuenta.correo.toLowerCase() === correo && cuenta.id !== valores.id
    );
    if (existente) throw new Error("Ya existe una cuenta con ese correo.");
    const registro = {
        id: valores.id || undefined,
        nombre: valores.nombre.trim(),
        correo,
        rol: valores.rol,
        sedeId: valores.sedeId,
        unidad: valores.unidad.trim(),
        estado: valores.estado || "Activo"
    };
    if (valores.contrasena) registro.contrasena = valores.contrasena;
    guardarRegistro("usuarios", registro, usuario.id);
    actualizarVistaConAviso("Usuario guardado localmente.");
}

// TÍTULO: Comprimir fotos y crear un ingreso con vigilante, sede y puerta
async function guardarAcceso(valores, formulario, usuario) {
    const datos = obtenerDatosAplicacion();
    const evidencias = await comprimirEvidencias(formulario.elements.evidencias?.files, 3);
    const invitacion = datos.invitaciones.find((elemento) =>
        elemento.codigo === valores.documento.trim() && ["Verificada", "Aprobada"].includes(elemento.estado)
    );
    if (valores.tipoPersona === "Visitante" && invitacion?.vence && new Date(invitacion.vence) < new Date()) {
        throw new Error("El código temporal de la invitación venció.");
    }
    guardarRegistro("accesos", {
        sedeId: usuario.sedeSeleccionada || usuario.sedeId,
        puerta: valores.puerta,
        nombre: valores.nombre.trim(),
        documento: valores.documento.trim(),
        tipoPersona: valores.tipoPersona,
        unidad: valores.unidad.trim(),
        observaciones: valores.observaciones.trim(),
        evidencias,
        movimiento: "Ingreso",
        vigilanteId: usuario.id,
        fechaIngreso: new Date().toISOString(),
        fechaSalida: ""
    }, usuario.id);
    if (invitacion) {
        guardarRegistro("invitaciones", { ...invitacion, estado: "Ingresó", usado: new Date().toISOString() }, usuario.id);
    }
    actualizarVistaConAviso("Ingreso guardado localmente.");
}

// TÍTULO: Crear invitación con código temporal y registro de aprobación requerido
function guardarInvitacion(valores, usuario) {
    const esProgramada = usuario.rol === "Residente" || valores.modalidad === "Programada";
    const vence = new Date(`${valores.fechaVisita}T${valores.horaVisita}:00`);
    vence.setHours(vence.getHours() + Number(valores.vigenciaHoras));
    const codigo = String(Math.floor(100000 + Math.random() * 900000));
    const invitacion = guardarRegistro("invitaciones", {
        sedeId: usuario.sedeSeleccionada || usuario.sedeId,
        visitante: valores.visitante.trim(),
        correo: valores.contacto.trim(),
        anfitrion: valores.anfitrion.trim(),
        unidad: valores.unidad.trim(),
        fechaVisita: valores.fechaVisita,
        horaVisita: valores.horaVisita,
        vigenciaHoras: Number(valores.vigenciaHoras),
        vence: vence.toISOString(),
        codigo,
        modalidad: esProgramada ? "Programada" : "No programada",
        placa: valores.placa.trim().toUpperCase(),
        estado: esProgramada ? "Pendiente de verificación" : "Pendiente de aprobación",
        creadorId: usuario.id
    }, usuario.id);

    registrarNotificacion({
        sedeId: invitacion.sedeId,
        destinatario: esProgramada ? invitacion.visitante : invitacion.anfitrion,
        canal: "Notificación local",
        asunto: esProgramada ? `Código local para ${invitacion.visitante}` : `Aprobación pendiente: ${invitacion.visitante}`,
        origen: invitacion.id
    }, usuario.id);
    actualizarVistaConAviso(`Invitación creada. Código de demostración: ${codigo}. No se envió por SMS ni correo.`);
}

// TÍTULO: Registrar un vehículo y evitar duplicar su placa
function guardarVehiculo(valores, usuario) {
    const placa = valores.placa.trim().replace(/\s+/g, "").toUpperCase();
    const datos = obtenerDatosAplicacion();
    if (datos.vehiculos.some((vehiculo) => vehiculo.placa.toUpperCase() === placa)) {
        throw new Error("Ya existe un vehículo registrado con esa placa.");
    }
    guardarRegistro("vehiculos", {
        sedeId: usuario.sedeSeleccionada || usuario.sedeId,
        placa,
        tipo: valores.tipo,
        color: valores.color.trim(),
        unidad: valores.unidad.trim(),
        propietario: valores.propietario.trim(),
        estado: "Activo"
    }, usuario.id);
    actualizarVistaConAviso("Vehículo guardado localmente.");
}

// TÍTULO: Registrar un paquete y crear el aviso local para su destinatario
async function guardarPaquete(valores, formulario, usuario) {
    const evidencias = await comprimirEvidencias(formulario.elements.evidencias?.files, 1);
    const paquete = guardarRegistro("paquetes", {
        sedeId: usuario.sedeSeleccionada || usuario.sedeId,
        destinatario: valores.destinatario.trim(),
        unidad: valores.unidad.trim(),
        remitente: valores.remitente.trim(),
        descripcion: valores.descripcion.trim(),
        estado: "Por recoger",
        recibidoPorId: usuario.id,
        fechaRecepcion: new Date().toISOString(),
        fechaEntrega: "",
        receptor: "",
        documentoReceptor: "",
        evidencias
    }, usuario.id);
    registrarNotificacion({
        sedeId: paquete.sedeId,
        destinatario: paquete.destinatario,
        canal: "Notificación local",
        asunto: "Paquete recibido en portería",
        origen: paquete.id
    }, usuario.id);
    actualizarVistaConAviso("Paquete registrado. El aviso quedó pendiente de un proveedor.");
}

// TÍTULO: Registrar una novedad con prioridad, estado inicial y evidencia
async function guardarNovedad(valores, formulario, usuario) {
    const evidencias = await comprimirEvidencias(formulario.elements.evidencias?.files, 3);
    guardarRegistro("novedades", {
        sedeId: usuario.sedeSeleccionada || usuario.sedeId,
        titulo: valores.titulo.trim(),
        tipo: valores.tipo,
        prioridad: valores.prioridad,
        estado: "Abierta",
        puerta: valores.puerta,
        descripcion: valores.descripcion.trim(),
        creadorId: usuario.id,
        creada: new Date().toISOString(),
        evidencias
    }, usuario.id);
    actualizarVistaConAviso("Novedad registrada con su contexto.");
}

// TÍTULO: Comprimir hasta el máximo permitido de fotografías para localStorage
async function comprimirEvidencias(archivos, maximo) {
    if (!archivos?.length) return [];
    if (archivos.length > maximo) throw new Error(`Puedes adjuntar hasta ${maximo} fotografía(s).`);
    return Promise.all(Array.from(archivos).map((archivo) => comprimirImagen(archivo)));
}

// TÍTULO: Reducir el tamaño de una imagen antes de guardarla en el navegador
async function comprimirImagen(archivo) {
    if (!archivo.type.startsWith("image/")) throw new Error("Selecciona únicamente archivos de imagen.");
    if (archivo.size > 8 * 1024 * 1024) throw new Error("Cada imagen debe pesar menos de 8 MB antes de comprimir.");

    const origen = await new Promise((resolver, rechazar) => {
        const lector = new FileReader();
        lector.onload = () => resolver(lector.result);
        lector.onerror = () => rechazar(new Error("No fue posible leer una fotografía."));
        lector.readAsDataURL(archivo);
    });
    const imagen = await new Promise((resolver, rechazar) => {
        const elemento = new Image();
        elemento.onload = () => resolver(elemento);
        elemento.onerror = () => rechazar(new Error("El formato de esta imagen no se puede procesar en el navegador."));
        elemento.src = origen;
    });

    const dimensionMaxima = 1280;
    const escala = Math.min(1, dimensionMaxima / Math.max(imagen.width, imagen.height));
    const lienzo = document.createElement("canvas");
    lienzo.width = Math.max(1, Math.round(imagen.width * escala));
    lienzo.height = Math.max(1, Math.round(imagen.height * escala));
    lienzo.getContext("2d").drawImage(imagen, 0, 0, lienzo.width, lienzo.height);

    let calidad = 0.75;
    let datos = lienzo.toDataURL("image/jpeg", calidad);
    while (datos.length > 420000 && calidad > 0.4) {
        calidad -= 0.1;
        datos = lienzo.toDataURL("image/jpeg", calidad);
    }
    if (datos.length > 420000) throw new Error("La fotografía sigue siendo muy pesada; usa una imagen más pequeña.");
    return { nombre: archivo.name.slice(0, 120), tipo: "image/jpeg", datos };
}

// TÍTULO: Filtrar listas de módulos sin volver a cargar los datos
function filtrarListaModulo(evento) {
    const entrada = evento.target;
    if (!entrada.matches("[data-busqueda], [data-filtro]")) return;
    const contenedor = contenidoAplicacion;
    const termino = (contenedor.querySelector("[data-busqueda]")?.value || "").trim().toLocaleLowerCase("es");
    const filtros = Array.from(contenedor.querySelectorAll("[data-filtro]"));
    const valorPorNombre = (nombre) => filtros.find((filtro) => filtro.dataset.filtro === nombre)?.value || "";

    const selectores = {
        usuarios: ["[data-fila-usuario]", "rol"],
        accesos: ["[data-fila-acceso]", "movimiento"],
        invitaciones: ["[data-fila-invitacion]", "estado-invitacion"],
        paquetes: ["[data-fila-paquete]", "estado-paquete"],
        novedades: ["[data-fila-novedad]", "estado-novedad"]
    };
    const tipoPorFiltro = {
        rol: "usuarios",
        movimiento: "accesos",
        "estado-invitacion": "invitaciones",
        "estado-paquete": "paquetes",
        "estado-novedad": "novedades",
        prioridad: "novedades"
    };
    const tipo = entrada.dataset.busqueda || tipoPorFiltro[entrada.dataset.filtro];
    if (!tipo || !selectores[tipo]) return;

    const [selectorFila, filtroEstado] = selectores[tipo];
    const filtroRol = valorPorNombre("rol");
    const filtroMovimiento = valorPorNombre("movimiento");
    const filtroEstadoValor = valorPorNombre(filtroEstado);
    const filtroPrioridad = valorPorNombre("prioridad");

    contenedor.querySelectorAll(selectorFila).forEach((fila) => {
        const coincideBusqueda = !termino || fila.dataset.busquedaTexto.includes(termino);
        const coincideEstado = !filtroEstadoValor || fila.dataset.estado === filtroEstadoValor;
        const coincideRol = !filtroRol || fila.dataset.rol === filtroRol;
        const coincideMovimiento = !filtroMovimiento || fila.dataset.movimiento === filtroMovimiento;
        const coincidePrioridad = !filtroPrioridad || fila.dataset.prioridad === filtroPrioridad;
        fila.hidden = !(coincideBusqueda && coincideEstado && coincideRol && coincideMovimiento && coincidePrioridad);
    });
}

// TÍTULO: Construir el reporte según sus filtros activos
function aplicarFiltrosReporte(evento) {
    evento.preventDefault();
    const filtros = new FormData(evento.target);
    const desde = filtros.get("desde");
    const hasta = filtros.get("hasta");
    if (desde && hasta && desde > hasta) {
        mostrarAvisoAplicacion("La fecha inicial no puede ser posterior a la fecha final.", true);
        return;
    }
    const tipo = filtros.get("tipo");
    const usuario = obtenerSesion();
    const datos = obtenerDatosAplicacion();
    const sede = datos.sedes.find((elemento) => elemento.id === usuario.sedeSeleccionada)
        || datos.sedes.find((elemento) => elemento.id === usuario.sedeId);
    document.querySelector("#resultado-reporte").innerHTML = tablaReporte(
        { datos, usuario, sede, sedeId: sede?.id || "" },
        tipo,
        desde,
        hasta
    );
}

// TÍTULO: Exportar un reporte filtrado en formato CSV compatible con hojas de cálculo
function exportarReporteCSV() {
    const filtrosFormulario = document.querySelector("#formulario-filtros-reporte");
    const filtros = filtrosFormulario ? new FormData(filtrosFormulario) : new FormData();
    const tipo = filtros.get("tipo") || "accesos";
    const datos = obtenerDatosAplicacion();
    const usuario = obtenerSesion();
    const sede = datos.sedes.find((elemento) => elemento.id === usuario.sedeSeleccionada)
        || datos.sedes.find((elemento) => elemento.id === usuario.sedeId);
    const desde = filtros.get("desde") || "";
    const hasta = filtros.get("hasta") || "";
    const registros = registrosVisibles({ datos, usuario, sedeId: sede?.id || "" }, tipo).filter((registro) => {
        const momento = registro.fechaIngreso || registro.fechaRecepcion || registro.creada || registro.creado;
        if (!momento) return true;
        const dia = new Date(momento).toISOString().slice(0, 10);
        return (!desde || dia >= desde) && (!hasta || dia <= hasta);
    });
    const columnas = {
        accesos: ["Persona", "Documento", "Movimiento", "Puerta", "Fecha"],
        paquetes: ["Destinatario", "Remitente", "Descripción", "Estado", "Recepción"],
        novedades: ["Título", "Tipo", "Prioridad", "Estado", "Creación"],
        invitaciones: ["Visitante", "Anfitrión", "Fecha de visita", "Código", "Estado"]
    };
    const claves = {
        accesos: ["nombre", "documento", "movimiento", "puerta", "fechaIngreso"],
        paquetes: ["destinatario", "remitente", "descripcion", "estado", "fechaRecepcion"],
        novedades: ["titulo", "tipo", "prioridad", "estado", "creada"],
        invitaciones: ["visitante", "anfitrion", "fechaVisita", "codigo", "estado"]
    };
    const filas = [
        columnas[tipo],
        ...registros.map((registro) => claves[tipo].map((clave) => registro[clave] || ""))
    ];
    const contenido = "\uFEFF" + filas.map((fila) => fila.map(celdaCSV).join(";")).join("\r\n");
    const enlace = document.createElement("a");
    const archivo = new Blob([contenido], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(archivo);
    enlace.href = url;
    enlace.download = `odincore-${tipo}-${new Date().toISOString().slice(0, 10)}.csv`;
    enlace.click();
    URL.revokeObjectURL(url);
    mostrarAvisoAplicacion("Reporte CSV generado con los datos locales filtrados.");
}

// TÍTULO: Escapar comillas y neutralizar fórmulas en valores de CSV
function celdaCSV(valor) {
    let texto = String(valor ?? "");
    if (/^[=+\-@]/.test(texto)) texto = `'${texto}`;
    return `"${texto.replace(/"/g, '""')}"`;
}

// TÍTULO: Guardar listas separadas por coma como arreglos limpios
function dividirLista(texto) {
    return texto.split(",").map((elemento) => elemento.trim()).filter(Boolean);
}

// TÍTULO: Volver a dibujar el módulo actual después de guardar
function actualizarVistaConAviso(texto, esError = false) {
    renderizarContenidoAplicacion();
    mostrarAvisoAplicacion(texto, esError);
}

// TÍTULO: Iniciar y terminar sesión sin borrar el almacenamiento local
function configurarSesionAplicacion() {
    document.querySelector("#boton-cerrar-sesion").addEventListener("click", () => {
        cerrarSesionLocal();
        vistaActual = "inicio";
        sitioPublico.hidden = false;
        aplicacionMvp.hidden = true;
        window.scrollTo({ top: 0, behavior: "smooth" });
        mostrarAvisoAplicacion("Sesión cerrada. Los registros siguen guardados en este dispositivo.");
    });
}

// TÍTULO: Configurar navegación por rol, filtros y selector de sede
function configurarInteraccionesAplicacion() {
    aplicacionMvp.addEventListener("click", procesarClicAplicacion);
    contenidoAplicacion.addEventListener("submit", enviarFormularioModulo);
    contenidoAplicacion.addEventListener("input", filtrarListaModulo);
    contenidoAplicacion.addEventListener("change", filtrarListaModulo);
    document.querySelector("#selector-sede").addEventListener("change", (evento) => {
        try {
            cambiarSedeActiva(evento.target.value);
            vistaActual = "inicio";
            mostrarAplicacion();
        } catch (error) {
            mostrarAvisoAplicacion(error.message, true);
        }
    });
    document.querySelector("#contenido-aplicacion").addEventListener("submit", (evento) => {
        if (evento.target.id === "formulario-filtros-reporte") aplicarFiltrosReporte(evento);
    });
    botonMenuAplicacion.addEventListener("click", () => {
        const abierto = botonMenuAplicacion.getAttribute("aria-expanded") !== "true";
        botonMenuAplicacion.setAttribute("aria-expanded", String(abierto));
        botonMenuAplicacion.setAttribute("aria-label", abierto ? "Cerrar navegación" : "Abrir navegación");
        document.querySelector(".barra-lateral").classList.toggle("barra-lateral-abierta", abierto);
    });
    dialogoEntrega.querySelector(".boton-cerrar").addEventListener("click", () => dialogoEntrega.close());
    dialogoEntrega.addEventListener("click", (evento) => {
        if (evento.target === dialogoEntrega) dialogoEntrega.close();
    });
    formularioEntrega.addEventListener("submit", enviarEntregaPaquete);
}

// TÍTULO: Gestionar la conectividad sin afirmar que exista sincronización remota
function configurarEstadoLocal() {
    window.addEventListener("online", actualizarEstadoConexion);
    window.addEventListener("offline", actualizarEstadoConexion);
    window.addEventListener("storage", (evento) => {
        if (evento.key === "odincore-mvp-v1" && obtenerSesion()) mostrarAplicacion();
    });
}

// TÍTULO: Preparar la página y los módulos para abrirse sin conexión
function registrarModoSinConexion() {
    if (!("serviceWorker" in navigator) || window.location.protocol === "file:") return;
    navigator.serviceWorker.register("../service-worker.js", { scope: "../" })
        .catch(() => {
            mostrarAvisoAplicacion("No se pudo preparar la caché sin conexión. Los datos locales siguen disponibles mientras esta página permanezca abierta.", true);
        });
}

// TÍTULO: Inicializar almacenamiento, página pública y sesión existente
function inicializarPagina() {
    configurarDialogoSesion();
    configurarFiltrosSoluciones();
    configurarNavegacionPublica();
    configurarSesionAplicacion();
    configurarInteraccionesAplicacion();

    try {
        inicializarAlmacenamiento();
        conectarValidacionEnLinea(formularioDemo);
        conectarValidacionEnLinea(formularioSesion);
        formularioDemo.addEventListener("submit", enviarSolicitudDemo);
        formularioSesion.addEventListener("submit", enviarInicioSesion);
        if (obtenerSesion()) mostrarAplicacion();
    } catch (error) {
        mensajeGlobal.textContent = error.message;
        mensajeGlobal.classList.add("mensaje-global-error");
        mensajeGlobal.hidden = false;
    }

    configurarEstadoLocal();
    registrarModoSinConexion();
}

inicializarPagina();
