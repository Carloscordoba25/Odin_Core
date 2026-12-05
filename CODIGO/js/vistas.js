const NOMBRES_VISTAS = {
    inicio: "Inicio",
    sedes: "Sedes",
    usuarios: "Usuarios y roles",
    accesos: "Visitas y accesos",
    visitantes: "Visitantes",
    vehiculos: "Vehículos",
    paquetes: "Correspondencia y paquetes",
    novedades: "Novedades",
    notificaciones: "Notificaciones",
    reportes: "Reportes",
    configuracion: "Configuración"
};

const MODULOS = [
    { id: "inicio", icono: "⌂", roles: ["Administrador", "Vigilante", "Residente"] },
    { id: "sedes", icono: "▦", roles: ["Administrador"] },
    { id: "usuarios", icono: "♙", roles: ["Administrador"] },
    { id: "accesos", icono: "▣", roles: ["Administrador", "Vigilante"] },
    { id: "visitantes", icono: "♧", roles: ["Administrador", "Vigilante", "Residente"] },
    { id: "vehiculos", icono: "▰", roles: ["Administrador", "Vigilante", "Residente"] },
    { id: "paquetes", icono: "▤", roles: ["Administrador", "Vigilante", "Residente"] },
    { id: "novedades", icono: "⚑", roles: ["Administrador", "Vigilante"] },
    { id: "notificaciones", icono: "♢", roles: ["Administrador", "Vigilante", "Residente"] },
    { id: "reportes", icono: "▥", roles: ["Administrador"] },
    { id: "configuracion", icono: "⚙", roles: ["Administrador"] }
];

// TÍTULO: Escapar texto dinámico antes de insertarlo en una vista
export function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, (caracter) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);
}

// TÍTULO: Formatear fechas locales para lectura rápida
export function fechaLegible(valor, incluirHora = true) {
    if (!valor) return "—";
    const fecha = new Date(valor);
    if (Number.isNaN(fecha.getTime())) return "—";
    return new Intl.DateTimeFormat("es-CO", incluirHora
        ? { dateStyle: "medium", timeStyle: "short" }
        : { dateStyle: "medium" }).format(fecha);
}

// TÍTULO: Crear las opciones de sedes disponibles
function opcionesSede(sedes, seleccionada) {
    return sedes.map((sede) =>
        `<option value="${escaparHTML(sede.id)}" ${sede.id === seleccionada ? "selected" : ""}>${escaparHTML(sede.nombre)}</option>`
    ).join("");
}

// TÍTULO: Filtrar registros según el rol y la sede activa
export function registrosVisibles(contexto, entidad) {
    const registros = contexto.datos[entidad] || [];
    if (contexto.usuario.rol === "Administrador") {
        return registros.filter((registro) => !registro.sedeId || registro.sedeId === contexto.sedeId);
    }
    if (entidad === "invitaciones" && contexto.usuario.rol === "Residente") {
        return registros.filter((registro) => registro.creadorId === contexto.usuario.id || registro.anfitrion === contexto.usuario.nombre);
    }
    if (entidad === "paquetes" && contexto.usuario.rol === "Residente") {
        return registros.filter((registro) => registro.destinatario === contexto.usuario.nombre);
    }
    if (entidad === "vehiculos" && contexto.usuario.rol === "Residente") {
        return registros.filter((registro) => registro.propietario === contexto.usuario.nombre);
    }
    return registros.filter((registro) => !registro.sedeId || registro.sedeId === contexto.sedeId);
}

// TÍTULO: Construir la navegación permitida para el rol activo
export function renderizarNavegacion(rol, vistaActiva) {
    return MODULOS.filter((modulo) => modulo.roles.includes(rol)).map((modulo) => `
        <button class="enlace-modulo ${modulo.id === vistaActiva ? "modulo-activo" : ""}" type="button"
            data-vista="${modulo.id}" aria-current="${modulo.id === vistaActiva ? "page" : "false"}">
            <span class="icono-modulo" aria-hidden="true">${modulo.icono}</span>
            <span>${NOMBRES_VISTAS[modulo.id]}</span>
        </button>
    `).join("");
}

// TÍTULO: Mostrar una etiqueta de estado con estilo accesible
function etiquetaEstado(estado) {
    const clase = String(estado || "").toLowerCase().replace(/[^a-záéíóúñ0-9]+/g, "-");
    return `<span class="etiqueta-estado estado-${escaparHTML(clase)}">${escaparHTML(estado || "Sin estado")}</span>`;
}

// TÍTULO: Renderizar tarjetas de resumen con datos locales
function renderizarResumen(contexto) {
    const accesos = registrosVisibles(contexto, "accesos");
    const visitas = registrosVisibles(contexto, "invitaciones");
    const paquetes = registrosVisibles(contexto, "paquetes");
    const novedades = registrosVisibles(contexto, "novedades");
    const hoy = new Date().toDateString();
    const ingresosHoy = accesos.filter((acceso) => new Date(acceso.fechaIngreso).toDateString() === hoy).length;
    const visitasActivas = visitas.filter((visita) => !["Ingresó", "Expirada", "Rechazada"].includes(visita.estado)).length;
    const paquetesPendientes = paquetes.filter((paquete) => paquete.estado === "Por recoger").length;
    const novedadesAbiertas = novedades.filter((novedad) => novedad.estado !== "Cerrada").length;
    const novedadesAlta = novedades.filter((novedad) => novedad.prioridad === "Alta" && novedad.estado !== "Cerrada").slice(0, 4);
    const eventos = contexto.datos.auditoria.slice(0, 5);
    const usuarios = contexto.datos.usuarios;

    return `
        <section class="encabezado-vista">
            <div><p class="etiqueta-superior">Operación de hoy</p><h1>Resumen del día</h1>
                <p class="texto-secundario">Vista de ${escaparHTML(contexto.usuario.nombre)} · ${escaparHTML(contexto.sede?.nombre || "Todas las sedes")}</p></div>
            <div class="acciones-vista">
                ${contexto.usuario.rol === "Administrador" ? `<button class="boton boton-secundario" type="button" data-vista="usuarios">♙ Ir a usuarios</button>` : ""}
                <button class="boton boton-principal" type="button" data-vista="reportes" ${contexto.usuario.rol !== "Administrador" ? "hidden" : ""}>▥ Ver reportes</button>
            </div>
        </section>
        <div class="rejilla-indicadores">
            <article class="tarjeta-indicador"><span>Ingresos hoy</span><strong>${ingresosHoy}</strong><small>Guardados en este dispositivo</small></article>
            <article class="tarjeta-indicador indicador-azul"><span>Visitas activas</span><strong>${visitasActivas}</strong><small>Invitaciones sin cerrar</small></article>
            <article class="tarjeta-indicador indicador-ambar"><span>Paquetes pendientes</span><strong>${paquetesPendientes}</strong><small>Por recoger en portería</small></article>
            <article class="tarjeta-indicador indicador-rojo"><span>Novedades abiertas</span><strong>${novedadesAbiertas}</strong><small>Requieren seguimiento</small></article>
        </div>
        <div class="rejilla-paneles">
            <section class="panel panel-grafico">
                <div class="titulo-panel"><div><p class="etiqueta-superior">Últimos siete días</p><h2>Ingresos registrados</h2></div>
                    <span class="total-panel">${accesos.length} total</span></div>
                <div class="grafico-barras" role="img" aria-label="Ingresos diarios registrados en el almacenamiento local">
                    ${renderizarGrafico(accesos)}
                </div>
                <p class="nota-local">El gráfico refleja únicamente los registros guardados en este navegador.</p>
            </section>
            <section class="panel panel-novedades">
                <div class="titulo-panel"><div><p class="etiqueta-superior">Seguimiento</p><h2>Novedades prioritarias</h2></div>
                    <button class="boton-enlace" type="button" data-vista="novedades">Ver todas</button></div>
                ${novedadesAlta.length ? novedadesAlta.map((novedad) => `
                    <article class="fila-novedad">
                        <div><strong>${escaparHTML(novedad.titulo)}</strong><small>${escaparHTML(nombreSede(contexto.datos.sedes, novedad.sedeId))} · ${fechaLegible(novedad.creada)}</small></div>
                        ${etiquetaEstado(novedad.prioridad)}
                    </article>`).join("") : `<p class="estado-vacio">No hay novedades de prioridad alta abiertas.</p>`}
            </section>
        </div>
        <section class="panel panel-auditoria">
            <div class="titulo-panel"><div><p class="etiqueta-superior">Trazabilidad</p><h2>Actividad reciente</h2></div></div>
            ${eventos.length ? `<div class="lista-actividad">${eventos.map((evento) => {
                const actor = usuarios.find((usuario) => usuario.id === evento.actorId);
                return `<div class="fila-actividad"><span class="punto-actividad" aria-hidden="true"></span><div><strong>${escaparHTML(actor?.nombre || "Prospecto")}</strong><span>${escaparHTML(evento.accion)} · ${escaparHTML(evento.entidad)}</span></div><time>${fechaLegible(evento.fecha)}</time></div>`;
            }).join("")}</div>` : `<p class="estado-vacio">Las acciones registradas aparecerán aquí.</p>`}
        </section>
    `;
}

// TÍTULO: Construir barras para el resumen semanal sin inventar métricas
function renderizarGrafico(accesos) {
    const hoy = new Date();
    const dias = [];
    for (let desplazamiento = 6; desplazamiento >= 0; desplazamiento -= 1) {
        const fecha = new Date(hoy);
        fecha.setDate(hoy.getDate() - desplazamiento);
        const total = accesos.filter((acceso) =>
            new Date(acceso.fechaIngreso).toDateString() === fecha.toDateString()
        ).length;
        dias.push({ fecha, total });
    }
    const maximo = Math.max(1, ...dias.map((dia) => dia.total));
    return dias.map((dia) => `
        <div class="columna-grafico" aria-label="${dia.total} ingresos el ${fechaLegible(dia.fecha, false)}">
            <span class="valor-grafico">${dia.total}</span>
            <span class="barra-grafico" style="--altura-barra:${Math.max(4, (dia.total / maximo) * 100)}%"></span>
            <small>${new Intl.DateTimeFormat("es-CO", { weekday: "short" }).format(dia.fecha)}</small>
        </div>
    `).join("");
}

// TÍTULO: Buscar el nombre de una sede en el catálogo local
function nombreSede(sedes, sedeId) {
    return sedes.find((sede) => sede.id === sedeId)?.nombre || "Sede no asignada";
}

// TÍTULO: Renderizar la administración de sedes
function renderizarSedes(contexto) {
    const sedes = contexto.datos.sedes;
    return `
        ${encabezadoModulo("Administración de sedes", "Gestiona los puntos de acceso de tu organización.", `<button class="boton boton-principal" type="button" data-accion="mostrar-formulario-sede">＋ Nueva sede</button>`)}
        <div class="rejilla-modulo-dos">
            <section class="panel">
                <h2>Sedes registradas <span class="contador">${sedes.length}</span></h2>
                ${sedes.length ? `<div class="lista-registros">${sedes.map((sede) => `
                    <article class="registro-card">
                        <div class="registro-cabecera"><div><h3>${escaparHTML(sede.nombre)}</h3><p>${escaparHTML(sede.direccion)}</p></div>${etiquetaEstado(sede.estado)}</div>
                        <p class="texto-secundario"><strong>Puntos de acceso:</strong> ${escaparHTML((sede.puertas || []).join(", ") || "Sin puertas")}</p>
                        <div class="acciones-registro">
                            <button class="boton boton-secundario boton-pequeno" type="button" data-accion="editar-sede" data-id="${escaparHTML(sede.id)}">Editar</button>
                            <button class="boton boton-peligro boton-pequeno" type="button" data-accion="cambiar-estado-sede" data-id="${escaparHTML(sede.id)}">${sede.estado === "Activa" ? "Desactivar" : "Activar"}</button>
                        </div>
                    </article>`).join("")}</div>` : `<p class="estado-vacio">Agrega la primera sede.</p>`}
            </section>
            <section class="panel" id="panel-formulario-sede" hidden>
                ${formularioSede(contexto)}
            </section>
        </div>
    `;
}

// TÍTULO: Crear el formulario de alta o edición de sede
function formularioSede(contexto, sede = {}) {
    return `
        <div class="titulo-panel"><h2>${sede.id ? "Editar sede" : "Nueva sede"}</h2><button class="boton-cerrar-panel" type="button" data-accion="ocultar-formulario-sede" aria-label="Cerrar formulario">×</button></div>
        <form class="formulario-modulo" data-formulario="sede">
            <input type="hidden" name="id" value="${escaparHTML(sede.id || "")}">
            <label>Nombre de la sede<input name="nombre" required maxlength="100" value="${escaparHTML(sede.nombre || "")}"></label>
            <label>Dirección<input name="direccion" required maxlength="180" value="${escaparHTML(sede.direccion || "")}"></label>
            <label>Puntos de acceso, separados por coma<input name="puertas" value="${escaparHTML((sede.puertas || []).join(", "))}" placeholder="Recepción principal, Acceso vehicular"></label>
            <label>Áreas, separadas por coma<input name="areas" value="${escaparHTML((sede.areas || []).join(", "))}" placeholder="Recepción, Ingeniería"></label>
            <button class="boton boton-principal" type="submit">Guardar sede</button>
        </form>
    `;
}

// TÍTULO: Renderizar gestión de usuarios y roles
function renderizarUsuarios(contexto) {
    const usuarios = contexto.datos.usuarios.filter((usuario) =>
        contexto.usuario.rol === "Administrador" || usuario.sedeId === contexto.sedeId
    );
    return `
        ${encabezadoModulo("Usuarios y roles", "Administra las cuentas locales y sus permisos.", `<button class="boton boton-principal" type="button" data-accion="mostrar-formulario-usuario">♙ Nuevo usuario</button>`)}
        <section class="panel panel-aviso">
            <strong>Prototipo local:</strong> las contraseñas de demostración se guardan en este navegador. No uses credenciales ni datos personales reales.
        </section>
        <section class="panel">
            <div class="barra-filtros"><label class="busqueda-modulo">Buscar usuario<input type="search" data-busqueda="usuarios" placeholder="Nombre o correo"></label>
                <label>Rol<select data-filtro="rol"><option value="">Todos los roles</option><option>Administrador</option><option>Vigilante</option><option>Residente</option></select></label></div>
            <div class="tabla-contenedor"><table><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Sede y unidad</th><th>Estado</th><th>Acciones</th></tr></thead>
                <tbody>${usuarios.map((usuario) => `<tr data-fila-usuario data-rol="${escaparHTML(usuario.rol)}" data-busqueda-texto="${escaparHTML(`${usuario.nombre} ${usuario.correo}`.toLowerCase())}">
                    <td><strong>${escaparHTML(usuario.nombre)}</strong></td><td>${escaparHTML(usuario.correo)}</td><td>${escaparHTML(usuario.rol)}</td>
                    <td>${escaparHTML(nombreSede(contexto.datos.sedes, usuario.sedeId))}${usuario.unidad ? `<small>${escaparHTML(usuario.unidad)}</small>` : ""}</td>
                    <td>${etiquetaEstado(usuario.estado)}</td>
                    <td class="celda-acciones"><button class="boton-enlace" type="button" data-accion="editar-usuario" data-id="${escaparHTML(usuario.id)}">Editar</button>
                    ${usuario.id !== contexto.usuario.id ? `<button class="boton-enlace enlace-peligro" type="button" data-accion="eliminar-usuario" data-id="${escaparHTML(usuario.id)}">Eliminar</button>` : ""}</td>
                </tr>`).join("") || `<tr><td colspan="6">No hay usuarios registrados.</td></tr>`}</tbody>
            </table></div>
        </section>
        <section class="panel panel-formulario-modulo" id="panel-formulario-usuario" hidden>${formularioUsuario(contexto)}</section>
    `;
}

// TÍTULO: Construir el formulario de creación o edición de usuario
function formularioUsuario(contexto, usuario = {}) {
    return `
        <div class="titulo-panel"><h2>${usuario.id ? "Editar usuario" : "Nuevo usuario"}</h2><button class="boton-cerrar-panel" type="button" data-accion="ocultar-formulario-usuario" aria-label="Cerrar formulario">×</button></div>
        <form class="formulario-modulo formulario-en-linea" data-formulario="usuario">
            <input type="hidden" name="id" value="${escaparHTML(usuario.id || "")}">
            <label>Nombre completo<input name="nombre" required maxlength="120" value="${escaparHTML(usuario.nombre || "")}"></label>
            <label>Correo electrónico<input name="correo" type="email" required maxlength="160" value="${escaparHTML(usuario.correo || "")}"></label>
            <label>Rol<select name="rol" required><option value="">Selecciona un rol</option>${["Administrador", "Vigilante", "Residente"].map((rol) => `<option ${usuario.rol === rol ? "selected" : ""}>${rol}</option>`).join("")}</select></label>
            <label>Sede<select name="sedeId" required>${opcionesSede(contexto.datos.sedes, usuario.sedeId || contexto.sedeId)}</select></label>
            <label>Unidad o área<input name="unidad" maxlength="80" value="${escaparHTML(usuario.unidad || "")}" placeholder="Torre A · 302"></label>
            <label>Estado<select name="estado"><option ${usuario.estado !== "Inactivo" ? "selected" : ""}>Activo</option><option ${usuario.estado === "Inactivo" ? "selected" : ""}>Inactivo</option></select></label>
            <label>${usuario.id ? "Nueva contraseña local (opcional)" : "Contraseña local de demostración"}<input name="contrasena" type="password" minlength="8" ${usuario.id ? "" : "required"} autocomplete="new-password" placeholder="${usuario.id ? "Deja vacío para conservarla" : "Mínimo 8 caracteres"}"></label>
            <button class="boton boton-principal" type="submit">Guardar usuario</button>
        </form>
    `;
}

// TÍTULO: Renderizar los ingresos y salidas de la sede
function renderizarAccesos(contexto) {
    const accesos = registrosVisibles(contexto, "accesos");
    return `
        ${encabezadoModulo("Visitas y accesos", "Registra movimientos con trazabilidad y observaciones.", `<button class="boton boton-principal" type="button" data-accion="ir-formulario-acceso">＋ Registrar ingreso</button>`)}
        <section class="panel panel-aviso"><strong>Continuidad local:</strong> los movimientos quedan guardados en este dispositivo, incluso sin conexión. No se sincronizan con otros equipos.</section>
        <section class="panel">
            <div class="barra-filtros"><label class="busqueda-modulo">Buscar por nombre, documento, unidad o placa<input type="search" data-busqueda="accesos" placeholder="Escribe para filtrar"></label>
                <label>Movimiento<select data-filtro="movimiento"><option value="">Todos</option><option>Ingreso</option><option>Salida</option></select></label></div>
            <div class="tabla-contenedor"><table><thead><tr><th>Persona</th><th>Tipo</th><th>Sede / puerta</th><th>Ingreso</th><th>Salida</th><th>Observaciones</th><th>Acción</th></tr></thead>
                <tbody>${accesos.map((acceso) => `<tr data-fila-acceso data-movimiento="${escaparHTML(acceso.movimiento)}" data-busqueda-texto="${escaparHTML(`${acceso.nombre} ${acceso.documento} ${acceso.unidad}`.toLowerCase())}">
                    <td><strong>${escaparHTML(acceso.nombre)}</strong><small>${escaparHTML(acceso.documento)}</small></td>
                    <td>${escaparHTML(acceso.tipoPersona)}</td><td>${escaparHTML(nombreSede(contexto.datos.sedes, acceso.sedeId))}<small>${escaparHTML(acceso.puerta)}</small></td>
                    <td>${fechaLegible(acceso.fechaIngreso)}</td><td>${acceso.fechaSalida ? fechaLegible(acceso.fechaSalida) : etiquetaEstado("En sede")}</td>
                    <td>${escaparHTML(acceso.observaciones || "—")}${acceso.evidencias?.length ? `<small>${acceso.evidencias.length} evidencia(s)</small>` : ""}</td>
                    <td>${!acceso.fechaSalida ? `<button class="boton-enlace" type="button" data-accion="registrar-salida" data-id="${escaparHTML(acceso.id)}">Registrar salida</button>` : "—"}</td>
                </tr>`).join("") || `<tr><td colspan="7">No hay movimientos registrados para esta sede.</td></tr>`}</tbody>
            </table></div>
        </section>
        <section class="panel panel-formulario-modulo" id="panel-formulario-acceso" hidden>${formularioAcceso(contexto)}</section>
    `;
}

// TÍTULO: Construir el formulario de ingreso con contexto y evidencia fotográfica
function formularioAcceso(contexto) {
    const puertas = contexto.sede?.puertas || ["Recepción principal"];
    return `
        <div class="titulo-panel"><h2>Registrar ingreso</h2><button class="boton-cerrar-panel" type="button" data-accion="ocultar-formulario-acceso" aria-label="Cerrar formulario">×</button></div>
        <form class="formulario-modulo formulario-en-linea" data-formulario="acceso">
            <label>Nombre de la persona<input name="nombre" required maxlength="120" autocomplete="off"></label>
            <label>Documento, QR o código<input name="documento" required maxlength="80" placeholder="Documento o código temporal"></label>
            <label>Tipo de persona<select name="tipoPersona" required><option>Visitante</option><option>Residente</option><option>Empleado</option><option>Estudiante</option><option>Contratista</option><option>Proveedor</option></select></label>
            <label>Unidad o área<input name="unidad" maxlength="80" placeholder="Torre A · 302 / Ingeniería"></label>
            <label>Puerta<select name="puerta">${puertas.map((puerta) => `<option>${escaparHTML(puerta)}</option>`).join("")}</select></label>
            <label>Observaciones<textarea name="observaciones" rows="2" maxlength="500" placeholder="Elementos, seriales o autorizaciones"></textarea></label>
            <label class="campo-archivo">Evidencias (hasta 3 fotos)<input name="evidencias" type="file" accept="image/*" multiple data-maximo-fotos="3"><small>Se comprimen y guardan localmente; máximo 3 imágenes por registro.</small></label>
            <button class="boton boton-principal" type="submit">Guardar ingreso</button>
        </form>
    `;
}

// TÍTULO: Renderizar invitaciones y aprobaciones por rol
function renderizarVisitantes(contexto) {
    const invitaciones = registrosVisibles(contexto, "invitaciones");
    const esResidente = contexto.usuario.rol === "Residente";
    const esVigilante = contexto.usuario.rol === "Vigilante";
    return `
        ${encabezadoModulo(esResidente ? "Mis visitantes" : "Visitantes y aprobaciones", esResidente ? "Crea invitaciones y responde solicitudes de acceso." : "Consulta invitaciones, códigos y solicitudes de aprobación.", `<button class="boton boton-principal" type="button" data-accion="mostrar-formulario-invitacion">＋ Nueva invitación</button>`)}
        <section class="panel panel-aviso"><strong>Verificación de demostración:</strong> el código se genera localmente. El envío real por SMS o correo requiere integrar un proveedor.</section>
        <section class="panel panel-formulario-modulo" id="panel-formulario-invitacion" hidden>${formularioInvitacion(contexto)}</section>
        <section class="panel">
            <div class="barra-filtros"><label class="busqueda-modulo">Buscar visitante<input type="search" data-busqueda="invitaciones" placeholder="Nombre o anfitrión"></label>
                <label>Estado<select data-filtro="estado-invitacion"><option value="">Todos los estados</option><option>Pendiente de aprobación</option><option>Pendiente de verificación</option><option>Verificada</option><option>Aprobada</option><option>Rechazada</option><option>Ingresó</option></select></label></div>
            <div class="tabla-contenedor"><table><thead><tr><th>Visitante</th><th>Anfitrión / unidad</th><th>Fecha y vigencia</th><th>Código temporal</th><th>Estado</th><th>Acciones</th></tr></thead>
                <tbody>${invitaciones.map((invitacion) => `<tr data-fila-invitacion data-estado="${escaparHTML(invitacion.estado)}" data-busqueda-texto="${escaparHTML(`${invitacion.visitante} ${invitacion.anfitrion}`.toLowerCase())}">
                    <td><strong>${escaparHTML(invitacion.visitante)}</strong><small>${escaparHTML(invitacion.correo || "Sin correo")}</small></td>
                    <td>${escaparHTML(invitacion.anfitrion)}<small>${escaparHTML(invitacion.unidad)}</small></td>
                    <td>${escaparHTML(invitacion.fechaVisita)} · ${escaparHTML(invitacion.horaVisita)}<small>Vigencia: ${escaparHTML(invitacion.vigenciaHoras)} horas</small></td>
                    <td class="codigo-temporal">${escaparHTML(invitacion.codigo)}</td><td>${etiquetaEstado(invitacion.estado)}</td>
                    <td class="celda-acciones">${renderizarAccionesInvitacion(invitacion, contexto, esResidente, esVigilante)}</td>
                </tr>`).join("") || `<tr><td colspan="6">No hay invitaciones para mostrar.</td></tr>`}</tbody>
            </table></div>
        </section>
    `;
}

// TÍTULO: Mostrar acciones permitidas según el estado de cada invitación
function renderizarAccionesInvitacion(invitacion, contexto, esResidente, esVigilante) {
    const acciones = [];
    if (invitacion.estado === "Pendiente de aprobación" && (esResidente || contexto.usuario.rol === "Administrador")) {
        acciones.push(`<button class="boton-enlace enlace-exito" type="button" data-accion="aprobar-invitacion" data-id="${escaparHTML(invitacion.id)}">Aprobar</button>`);
        acciones.push(`<button class="boton-enlace enlace-peligro" type="button" data-accion="rechazar-invitacion" data-id="${escaparHTML(invitacion.id)}">Rechazar</button>`);
    }
    if (invitacion.estado === "Pendiente de verificación" && (esResidente || contexto.usuario.rol === "Administrador")) {
        acciones.push(`<button class="boton-enlace" type="button" data-accion="verificar-invitacion" data-id="${escaparHTML(invitacion.id)}">Confirmar código</button>`);
    }
    if (invitacion.estado === "Verificada" || invitacion.estado === "Aprobada") {
        acciones.push(`<button class="boton-enlace" type="button" data-accion="ingreso-visitante" data-id="${escaparHTML(invitacion.id)}" ${esVigilante || contexto.usuario.rol === "Administrador" ? "" : "hidden"}>Registrar ingreso</button>`);
    }
    return acciones.join("") || "—";
}

// TÍTULO: Crear la invitación con vigencia y aprobación diferenciada
function formularioInvitacion(contexto) {
    const vigilante = contexto.usuario.rol === "Vigilante";
    return `
        <div class="titulo-panel"><h2>Nueva invitación</h2><button class="boton-cerrar-panel" type="button" data-accion="ocultar-formulario-invitacion" aria-label="Cerrar formulario">×</button></div>
        <form class="formulario-modulo formulario-en-linea" data-formulario="invitacion">
            <label>Nombre del visitante<input name="visitante" required maxlength="120"></label>
            <label>Correo o teléfono de verificación<input name="contacto" maxlength="160" placeholder="Correo o número de contacto"></label>
            <label>${vigilante ? "Persona que visita" : "Anfitrión"}<input name="anfitrion" required maxlength="120" value="${contexto.usuario.rol === "Residente" ? escaparHTML(contexto.usuario.nombre) : ""}" ${contexto.usuario.rol === "Residente" ? "readonly" : ""}></label>
            <label>Unidad o área<input name="unidad" maxlength="80" value="${contexto.usuario.unidad ? escaparHTML(contexto.usuario.unidad) : ""}" ${contexto.usuario.rol === "Residente" ? "readonly" : ""}></label>
            <label>Tipo de visita<select name="modalidad"><option value="Programada" ${vigilante ? "" : "selected"}>Programada</option><option value="No programada" ${vigilante ? "selected" : ""}>No programada</option></select></label>
            <label>Fecha de visita<input name="fechaVisita" type="date" required min="${new Date().toISOString().slice(0, 10)}" value="${new Date().toISOString().slice(0, 10)}"></label>
            <label>Hora de visita<input name="horaVisita" type="time" required value="12:00"></label>
            <label>Vigencia<select name="vigenciaHoras"><option value="2">2 horas</option><option value="8" selected>8 horas</option><option value="24">24 horas</option></select></label>
            <label>Vehículo opcional<input name="placa" maxlength="12" placeholder="ABC123"></label>
            <button class="boton boton-principal" type="submit">Crear invitación local</button>
        </form>
    `;
}

// TÍTULO: Renderizar vehículos y sus movimientos de acceso
function renderizarVehiculos(contexto) {
    const vehiculos = registrosVisibles(contexto, "vehiculos");
    const accesos = registrosVisibles(contexto, "accesos");
    return `
        ${encabezadoModulo("Vehículos", "Administra placas y consulta sus ingresos registrados.", `<button class="boton boton-principal" type="button" data-accion="mostrar-formulario-vehiculo">＋ Registrar vehículo</button>`)}
        <section class="panel panel-formulario-modulo" id="panel-formulario-vehiculo" hidden>${formularioVehiculo(contexto)}</section>
        <section class="panel">
            <div class="tabla-contenedor"><table><thead><tr><th>Placa</th><th>Tipo / color</th><th>Propietario</th><th>Unidad</th><th>Último movimiento</th><th>Acción</th></tr></thead>
                <tbody>${vehiculos.map((vehiculo) => {
                    const ultimoAcceso = accesos.find((acceso) => acceso.documento.toUpperCase() === vehiculo.placa.toUpperCase());
                    return `<tr><td class="codigo-temporal">${escaparHTML(vehiculo.placa)}</td><td>${escaparHTML(vehiculo.tipo)}<small>${escaparHTML(vehiculo.color)}</small></td>
                        <td>${escaparHTML(vehiculo.propietario)}</td><td>${escaparHTML(vehiculo.unidad)}</td><td>${ultimoAcceso ? fechaLegible(ultimoAcceso.fechaIngreso) : "Sin movimientos"}</td>
                        <td>${contexto.usuario.rol !== "Residente" ? `<button class="boton-enlace" type="button" data-accion="ingreso-vehiculo" data-id="${escaparHTML(vehiculo.id)}">Registrar ingreso</button>` : "—"}</td></tr>`;
                }).join("") || `<tr><td colspan="6">No hay vehículos registrados.</td></tr>`}</tbody>
            </table></div>
        </section>
    `;
}

// TÍTULO: Construir el formulario local de vehículos
function formularioVehiculo(contexto) {
    return `
        <div class="titulo-panel"><h2>Registrar vehículo</h2><button class="boton-cerrar-panel" type="button" data-accion="ocultar-formulario-vehiculo" aria-label="Cerrar formulario">×</button></div>
        <form class="formulario-modulo formulario-en-linea" data-formulario="vehiculo">
            <label>Placa<input name="placa" required maxlength="12" autocapitalize="characters" placeholder="ABC123"></label>
            <label>Tipo<select name="tipo"><option>Automóvil</option><option>Motocicleta</option><option>Camioneta</option><option>Bicicleta</option><option>Otro</option></select></label>
            <label>Color<input name="color" maxlength="40"></label>
            <label>Propietario<input name="propietario" required maxlength="120" value="${contexto.usuario.rol === "Residente" ? escaparHTML(contexto.usuario.nombre) : ""}"></label>
            <label>Unidad o área<input name="unidad" maxlength="80" value="${contexto.usuario.unidad ? escaparHTML(contexto.usuario.unidad) : ""}"></label>
            <button class="boton boton-principal" type="submit">Guardar vehículo</button>
        </form>
    `;
}

// TÍTULO: Renderizar la recepción y entrega de correspondencia
function renderizarPaquetes(contexto) {
    const paquetes = registrosVisibles(contexto, "paquetes");
    const puedeRecibir = contexto.usuario.rol !== "Residente";
    return `
        ${encabezadoModulo("Correspondencia y paquetes", "Registra la recepción y confirma quién recoge cada paquete.", puedeRecibir ? `<button class="boton boton-principal" type="button" data-accion="mostrar-formulario-paquete">＋ Registrar paquete</button>` : "")}
        ${puedeRecibir ? `<section class="panel panel-formulario-modulo" id="panel-formulario-paquete" hidden>${formularioPaquete()}</section>` : ""}
        <section class="panel">
            <div class="barra-filtros"><label class="busqueda-modulo">Buscar destinatario o remitente<input type="search" data-busqueda="paquetes" placeholder="Nombre o área"></label>
                <label>Estado<select data-filtro="estado-paquete"><option value="">Todos los estados</option><option>Por recoger</option><option>Entregado</option></select></label></div>
            <div class="tabla-contenedor"><table><thead><tr><th>Destinatario</th><th>Remitente</th><th>Descripción</th><th>Recepción</th><th>Estado</th><th>Confirmación</th></tr></thead>
                <tbody>${paquetes.map((paquete) => `<tr data-fila-paquete data-estado="${escaparHTML(paquete.estado)}" data-busqueda-texto="${escaparHTML(`${paquete.destinatario} ${paquete.remitente}`.toLowerCase())}">
                    <td><strong>${escaparHTML(paquete.destinatario)}</strong><small>${escaparHTML(paquete.unidad)}</small></td><td>${escaparHTML(paquete.remitente)}</td>
                    <td>${escaparHTML(paquete.descripcion || "Paquete")}</td><td>${fechaLegible(paquete.fechaRecepcion)}</td><td>${etiquetaEstado(paquete.estado)}</td>
                    <td>${paquete.estado === "Por recoger" ? `<button class="boton-enlace enlace-exito" type="button" data-accion="entregar-paquete" data-id="${escaparHTML(paquete.id)}">Confirmar entrega</button>` : `<small>${escaparHTML(paquete.receptor || "Recibido")}${paquete.documentoReceptor ? ` · ${escaparHTML(paquete.documentoReceptor)}` : ""}</small>`}</td>
                </tr>`).join("") || `<tr><td colspan="6">No hay paquetes para mostrar.</td></tr>`}</tbody>
            </table></div>
        </section>
    `;
}

// TÍTULO: Crear el formulario de recepción de paquetes
function formularioPaquete() {
    return `
        <div class="titulo-panel"><h2>Registrar recepción</h2><button class="boton-cerrar-panel" type="button" data-accion="ocultar-formulario-paquete" aria-label="Cerrar formulario">×</button></div>
        <form class="formulario-modulo formulario-en-linea" data-formulario="paquete">
            <label>Destinatario<input name="destinatario" required maxlength="120"></label>
            <label>Unidad o área<input name="unidad" maxlength="80"></label>
            <label>Remitente<input name="remitente" required maxlength="120"></label>
            <label>Descripción<input name="descripcion" maxlength="160" placeholder="Sobre, caja u otro"></label>
            <label class="campo-archivo">Foto de recepción<input name="evidencias" type="file" accept="image/*" multiple data-maximo-fotos="1"><small>Una imagen comprimida y guardada localmente.</small></label>
            <button class="boton boton-principal" type="submit">Guardar paquete y generar aviso local</button>
        </form>
    `;
}

// TÍTULO: Renderizar las novedades y su seguimiento
function renderizarNovedades(contexto) {
    const novedades = registrosVisibles(contexto, "novedades");
    return `
        ${encabezadoModulo("Novedades", "Documenta incidentes, eventos y observaciones de la sede.", `<button class="boton boton-principal" type="button" data-accion="mostrar-formulario-novedad">＋ Nueva novedad</button>`)}
        <section class="panel panel-aviso"><strong>Registro con contexto:</strong> incluye observaciones y, si aplica, fotos para facilitar el seguimiento.</section>
        <section class="panel panel-formulario-modulo" id="panel-formulario-novedad" hidden>${formularioNovedad(contexto)}</section>
        <section class="panel">
            <div class="barra-filtros"><label class="busqueda-modulo">Buscar novedad<input type="search" data-busqueda="novedades" placeholder="Título, puerta o descripción"></label>
                <label>Estado<select data-filtro="estado-novedad"><option value="">Todos</option><option>Abierta</option><option>En seguimiento</option><option>Cerrada</option></select></label>
                <label>Prioridad<select data-filtro="prioridad"><option value="">Todas</option><option>Alta</option><option>Media</option><option>Baja</option></select></label></div>
            <div class="lista-registros">${novedades.map((novedad) => `
                <article class="registro-card" data-fila-novedad data-estado="${escaparHTML(novedad.estado)}" data-prioridad="${escaparHTML(novedad.prioridad)}" data-busqueda-texto="${escaparHTML(`${novedad.titulo} ${novedad.puerta} ${novedad.descripcion}`.toLowerCase())}">
                    <div class="registro-cabecera"><div><p class="etiqueta-superior">${escaparHTML(novedad.tipo)} · ${escaparHTML(nombreSede(contexto.datos.sedes, novedad.sedeId))}</p><h3>${escaparHTML(novedad.titulo)}</h3></div>${etiquetaEstado(novedad.prioridad)}</div>
                    <p>${escaparHTML(novedad.descripcion)}</p><p class="texto-secundario">${escaparHTML(novedad.puerta)} · ${fechaLegible(novedad.creada)} · ${etiquetaEstado(novedad.estado)}</p>
                    ${novedad.evidencias?.length ? `<div class="miniaturas-evidencia">${novedad.evidencias.map((foto) => `<img src="${escaparHTML(foto.datos)}" alt="${escaparHTML(foto.nombre || "Evidencia de novedad")}">`).join("")}</div>` : ""}
                    ${novedad.estado !== "Cerrada" ? `<div class="acciones-registro">${novedad.estado === "Abierta" ? `<button class="boton boton-secundario boton-pequeno" type="button" data-accion="seguir-novedad" data-id="${escaparHTML(novedad.id)}">Iniciar seguimiento</button>` : ""}<button class="boton boton-principal boton-pequeno" type="button" data-accion="cerrar-novedad" data-id="${escaparHTML(novedad.id)}">Cerrar novedad</button></div>` : ""}
                </article>`).join("") || `<p class="estado-vacio">No hay novedades registradas.</p>`}</div>
        </section>
    `;
}

// TÍTULO: Crear una novedad con prioridad y evidencia local
function formularioNovedad(contexto) {
    const puertas = contexto.sede?.puertas || ["Recepción principal"];
    return `
        <div class="titulo-panel"><h2>Nueva novedad</h2><button class="boton-cerrar-panel" type="button" data-accion="ocultar-formulario-novedad" aria-label="Cerrar formulario">×</button></div>
        <form class="formulario-modulo formulario-en-linea" data-formulario="novedad">
            <label>Título<input name="titulo" required maxlength="120"></label>
            <label>Tipo<select name="tipo"><option>Incidente</option><option>Evento</option><option>Observación</option></select></label>
            <label>Prioridad<select name="prioridad"><option>Alta</option><option selected>Media</option><option>Baja</option></select></label>
            <label>Puerta o área<select name="puerta">${puertas.map((puerta) => `<option>${escaparHTML(puerta)}</option>`).join("")}</select></label>
            <label class="campo-ancho">Descripción y observaciones<textarea name="descripcion" rows="3" required maxlength="1000"></textarea></label>
            <label class="campo-archivo">Evidencias (hasta 3 fotos)<input name="evidencias" type="file" accept="image/*" multiple data-maximo-fotos="3"><small>Se comprimen y guardan localmente.</small></label>
            <button class="boton boton-principal" type="submit">Guardar novedad</button>
        </form>
    `;
}

// TÍTULO: Renderizar el historial local de notificaciones
function renderizarNotificaciones(contexto) {
    const notificaciones = registrosVisibles(contexto, "notificaciones");
    return `
        ${encabezadoModulo("Notificaciones", "Consulta los avisos generados por la operación local.", "")}
        <section class="panel panel-aviso"><strong>Integración pendiente:</strong> los eventos quedan registrados aquí. WhatsApp, SMS, correo transaccional y push requieren proveedores configurados.</section>
        <section class="panel"><div class="lista-registros">
            ${notificaciones.map((notificacion) => `<article class="registro-card fila-notificacion">
                <span class="icono-notificacion" aria-hidden="true">${notificacion.canal === "WhatsApp" ? "▣" : "✉"}</span>
                <div><h3>${escaparHTML(notificacion.asunto)}</h3><p>${escaparHTML(notificacion.destinatario)} · ${escaparHTML(notificacion.canal)}</p><small>${fechaLegible(notificacion.fecha)}</small></div>
                ${etiquetaEstado(notificacion.estado)}
            </article>`).join("") || `<p class="estado-vacio">No hay avisos en el historial local.</p>`}
        </div></section>
    `;
}

// TÍTULO: Renderizar filtros y resumen para reportes básicos exportables
function renderizarReportes(contexto) {
    const inicio = new Date();
    inicio.setDate(inicio.getDate() - 30);
    const hoy = new Date().toISOString().slice(0, 10);
    return `
        ${encabezadoModulo("Reportes y exportación", "Filtra los datos de este dispositivo y expórtalos para el piloto.", `<button class="boton boton-secundario" type="button" data-accion="exportar-csv">▤ Exportar CSV</button><button class="boton boton-principal" type="button" data-accion="imprimir-reporte">▧ Guardar como PDF</button>`)}
        <section class="panel">
            <form class="filtros-reporte" id="formulario-filtros-reporte">
                <label>Tipo de reporte<select name="tipo"><option value="accesos">Visitas y accesos</option><option value="paquetes">Correspondencia</option><option value="novedades">Novedades</option><option value="invitaciones">Visitantes</option></select></label>
                <label>Desde<input name="desde" type="date" value="${inicio.toISOString().slice(0, 10)}"></label>
                <label>Hasta<input name="hasta" type="date" value="${hoy}"></label>
                <button class="boton boton-secundario" type="submit">Aplicar filtros</button>
            </form>
        </section>
        <p class="aviso-reporte">Los reportes locales no incluyen datos sensibles ni se comparten con el servidor.</p>
        <section class="panel" id="resultado-reporte">${tablaReporte(contexto, "accesos", inicio.toISOString().slice(0, 10), hoy)}</section>
    `;
}

// TÍTULO: Construir filas del reporte según rango y módulo seleccionado
export function tablaReporte(contexto, entidad, desde, hasta) {
    const registros = registrosVisibles(contexto, entidad).filter((registro) => {
        const momento = registro.fechaIngreso || registro.fechaRecepcion || registro.creada || registro.fecha || registro.creado;
        if (!momento) return true;
        const dia = new Date(momento).toISOString().slice(0, 10);
        return (!desde || dia >= desde) && (!hasta || dia <= hasta);
    });
    const columnas = {
        accesos: ["Persona", "Documento", "Movimiento", "Puerta", "Fecha"],
        paquetes: ["Destinatario", "Remitente", "Descripción", "Estado", "Recepción"],
        novedades: ["Título", "Tipo", "Prioridad", "Estado", "Creación"],
        invitaciones: ["Visitante", "Anfitrión", "Fecha de visita", "Código", "Estado"]
    }[entidad];
    const claves = {
        accesos: ["nombre", "documento", "movimiento", "puerta", "fechaIngreso"],
        paquetes: ["destinatario", "remitente", "descripcion", "estado", "fechaRecepcion"],
        novedades: ["titulo", "tipo", "prioridad", "estado", "creada"],
        invitaciones: ["visitante", "anfitrion", "fechaVisita", "codigo", "estado"]
    }[entidad];

    return `<div class="tabla-contenedor"><table><thead><tr>${columnas.map((columna) => `<th>${columna}</th>`).join("")}</tr></thead>
        <tbody>${registros.map((registro) => `<tr>${claves.map((clave) => `<td>${escaparHTML(clave.startsWith("fecha") || clave === "creada" ? fechaLegible(registro[clave]) : registro[clave] || "—")}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${columnas.length}">No hay datos para el período seleccionado.</td></tr>`}</tbody>
        </table></div><p class="pie-tabla">${registros.length} registro(s) · datos locales</p>`;
}

// TÍTULO: Renderizar la información local y las limitaciones de configuración
function renderizarConfiguracion(contexto) {
    const auditoria = contexto.datos.auditoria;
    const usuarios = contexto.datos.usuarios;
    return `
        ${encabezadoModulo("Configuración del piloto", "Información local, métricas básicas y límites de esta versión.", "")}
        <div class="rejilla-modulo-dos">
            <section class="panel"><p class="etiqueta-superior">Organización</p><h2>${escaparHTML(contexto.datos.organizacion.nombre)}</h2>
                <p class="texto-secundario">Los datos se guardan en el almacenamiento local del navegador actual.</p>
                <form class="formulario-modulo formulario-organizacion" data-formulario="organizacion">
                    <label>Nombre de la organización<input name="nombre" required maxlength="160" value="${escaparHTML(contexto.datos.organizacion.nombre)}"></label>
                    <button class="boton boton-principal" type="submit">Guardar organización</button>
                </form>
                <dl class="lista-configuracion"><div><dt>Versión de esquema local</dt><dd>${contexto.datos.version}.0</dd></div><div><dt>Usuarios</dt><dd>${usuarios.length}</dd></div><div><dt>Eventos de auditoría</dt><dd>${auditoria.length}</dd></div><div><dt>Solicitudes de demo locales</dt><dd>${contexto.datos.solicitudesDemo.length}</dd></div></dl>
            </section>
            <section class="panel"><p class="etiqueta-superior">Métricas MVP</p><h2>Indicadores del piloto</h2>
                <ul class="lista-metricas"><li><strong>M-01</strong> Tiempo de registro de ingreso objetivo: ≤ 15 s.</li><li><strong>M-02</strong> Uso de invitaciones digitales objetivo: ≥ 60 %.</li><li><strong>M-03</strong> Novedades con contexto objetivo: ≥ 80 %.</li><li><strong>M-04</strong> Uso activo semanal objetivo: ≥ 70 %.</li></ul>
                <p class="nota-local">Los objetivos son referencias del PRD; esta versión local no envía analítica.</p>
            </section>
        </div>
        <section class="panel panel-aviso"><strong>Fuera de este MVP:</strong> personas de interés y operación multisede de operador (v1.1), integraciones de CCTV, torniquetes y reportes avanzados (v2.0), biometría y lectura automática de placas (v3.0). MFA, cifrado en reposo, sincronización entre equipos y proveedores de notificación requieren backend e infraestructura.</section>
    `;
}

// TÍTULO: Crear el encabezado estándar de cada módulo
function encabezadoModulo(titulo, descripcion, acciones) {
    return `<section class="encabezado-vista"><div><p class="etiqueta-superior">OdinCore · MVP v1.0</p><h1>${titulo}</h1><p class="texto-secundario">${descripcion}</p></div><div class="acciones-vista">${acciones}</div></section>`;
}

// TÍTULO: Seleccionar y generar el contenido correspondiente a cada módulo
export function renderizarVista(vista, contexto) {
    switch (vista) {
        case "inicio": return renderizarResumen(contexto);
        case "sedes": return renderizarSedes(contexto);
        case "usuarios": return renderizarUsuarios(contexto);
        case "accesos": return renderizarAccesos(contexto);
        case "visitantes": return renderizarVisitantes(contexto);
        case "vehiculos": return renderizarVehiculos(contexto);
        case "paquetes": return renderizarPaquetes(contexto);
        case "novedades": return renderizarNovedades(contexto);
        case "notificaciones": return renderizarNotificaciones(contexto);
        case "reportes": return renderizarReportes(contexto);
        case "configuracion": return renderizarConfiguracion(contexto);
        default: return `<section class="panel"><h1>Módulo no disponible</h1></section>`;
    }
}

// TÍTULO: Obtener el nombre visible de una vista autorizada
export function nombreVista(vista) {
    return NOMBRES_VISTAS[vista] || NOMBRES_VISTAS.inicio;
}
