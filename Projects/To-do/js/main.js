
/* =================================
   Narehate Tasks - FUNCIONALIDAD
================================= */


// =================================
// ELEMENTOS HTML
// =================================

const entradaTarea = document.getElementById("entrada-tarea");
const botonAgregar = document.getElementById("boton-agregar");
const prioridadTarea = document.getElementById("prioridad-tarea");
const listaTareas = document.getElementById("lista-tareas");
const botonesFiltro = document.querySelectorAll(".filtro");
const botonOrdenar = document.getElementById("boton-ordenar");


// =================================
// VARIABLES
// =================================

let tareas = [];
let filtroActual = "todas";
let ordenPrioridad = "alta";


// =================================
// VALIDAR PRIORIDAD
// =================================

function obtenerPrioridadValida(prioridad) {

    const prioridadesValidas = ["baja", "media", "alta"];

    if (prioridadesValidas.includes(prioridad)) {
        return prioridad;
    }

    return "media";

}


// =================================
// GUARDAR TAREAS
// =================================

function guardarTareas() {

    localStorage.setItem("tareas", JSON.stringify(tareas));

}


// =================================
// CARGAR TAREAS
// =================================

function cargarTareas() {

    const tareasGuardadas = localStorage.getItem("tareas");

    if (tareasGuardadas !== null) {

        try {

            const datos = JSON.parse(tareasGuardadas);

            if (Array.isArray(datos)) {

                tareas = datos.map(function(tarea) {

                    return {
                        texto: tarea.texto || "",
                        completada: Boolean(tarea.completada),
                        prioridad: obtenerPrioridadValida(tarea.prioridad)
                    };

                });

            }

        } catch (error) {

            console.error("Error al cargar las tareas:", error);
            tareas = [];

        }

    }

}


// =================================
// ACTUALIZAR ESTADÍSTICAS
// =================================

function actualizarContador() {

    const total = tareas.length;

    const pendientes = tareas.filter(function(tarea) {
        return !tarea.completada;
    }).length;

    const completadas = tareas.filter(function(tarea) {
        return tarea.completada;
    }).length;


    document.getElementById("total-tareas").textContent = total;

    document.getElementById("tareas-pendientes").textContent = pendientes;

    document.getElementById("tareas-completadas").textContent = completadas;


    let porcentaje = 0;

    if (total > 0) {
        porcentaje = Math.round((completadas / total) * 100);
    }


    document.getElementById("porcentaje-progreso").textContent =
        porcentaje + "%";

    document.getElementById("relleno-progreso").style.width =
        porcentaje + "%";

}


// =================================
// ORDENAR POR PRIORIDAD
// =================================

function ordenarPorPrioridad() {

    const orden = {
        alta: 3,
        media: 2,
        baja: 1
    };

    // Guardar posiciones actuales de las tareas

    const posicionesAnteriores = new Map();

    listaTareas.querySelectorAll("li").forEach(function(elemento) {

        posicionesAnteriores.set(
            elemento.tarea,
            elemento.getBoundingClientRect()
        );

    });

    // Cambiar dirección del ordenamiento

    ordenPrioridad = ordenPrioridad === "alta" ? "baja" : "alta";

    // Ordenar tareas

    const tareasOrdenadas = tareas
        .map(function(tarea, indice) {
            return {
                tarea: tarea,
                indice: indice
            };
        })
        .sort(function(a, b) {

            const diferencia = ordenPrioridad === "alta"
                ? orden[b.tarea.prioridad] - orden[a.tarea.prioridad]
                : orden[a.tarea.prioridad] - orden[b.tarea.prioridad];

            return diferencia || a.indice - b.indice;

        })
        .map(function(elemento) {
            return elemento.tarea;
        });

    tareas = tareasOrdenadas;

    guardarTareas();
    mostrarTareas();

    // Animar movimiento de las tareas

    animarMovimientoTareas(posicionesAnteriores);

    actualizarTextoBotonOrdenar();

}


// =================================
// ACTUALIZAR TEXTO DEL BOTÓN
// =================================

function actualizarTextoBotonOrdenar() {
    const flecha = document.getElementById("flecha-orden");
    flecha.textContent = "↑";
    flecha.classList.toggle("girar");
}

// =================================
// ANIMACIÓN DE MOVIMIENTO
// =================================

function animarMovimientoTareas(posicionesAnteriores) {

    listaTareas.querySelectorAll("li").forEach(function(elemento) {

        const posicionAnterior = posicionesAnteriores.get(elemento.tarea);

        if (!posicionAnterior) {
            return;
        }

        const posicionNueva = elemento.getBoundingClientRect();

        const desplazamiento = posicionAnterior.top - posicionNueva.top;

        if (desplazamiento === 0) {
            return;
        }

        elemento.style.transition = "none";

        elemento.style.transform =
            `translateY(${desplazamiento}px)`;

        elemento.getBoundingClientRect();

        requestAnimationFrame(function() {

            elemento.style.transition = "transform 0.25s ease";

            elemento.style.transform = "translateY(0)";

        });

    });

}

// =================================
// MOSTRAR TAREAS
// =================================

function mostrarTareas() {

    listaTareas.innerHTML = "";

    tareas.forEach(function(tarea, indice) {

        // FILTROS

        if (filtroActual === "pendientes" && tarea.completada) {
            return;
        }

        if (filtroActual === "completadas" && !tarea.completada) {
            return;
        }


        // ELEMENTO PRINCIPAL

        const nuevaTarea = document.createElement("li");
        nuevaTarea.tarea = tarea;
        
        if (tarea.completada) {
            nuevaTarea.classList.add("completada");
        }


        // CONTENEDOR DEL CONTENIDO

        const contenidoTarea = document.createElement("div");

        contenidoTarea.classList.add("contenido-tarea");


        // TEXTO

        const textoTarea = document.createElement("span");

        textoTarea.classList.add("texto-tarea");
        textoTarea.textContent = tarea.texto;


        // INDICADOR DE BATERÍA

        const indicadorBateria = document.createElement("span");

        indicadorBateria.className =
            `indicador-bateria prioridad-${tarea.prioridad}`;

        indicadorBateria.title = `Prioridad ${tarea.prioridad}`;

        indicadorBateria.setAttribute(
            "aria-label",
            `Prioridad ${tarea.prioridad}`
        );

        indicadorBateria.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;


        // AGREGAR TEXTO E INDICADOR

        contenidoTarea.appendChild(textoTarea);
        contenidoTarea.appendChild(indicadorBateria);


        // CONTENEDOR DE ACCIONES

        const accionesTarea = document.createElement("div");

        accionesTarea.classList.add("acciones-tarea");


        // BOTÓN EDITAR

        const botonEditar = document.createElement("button");

        botonEditar.type = "button";

        botonEditar.innerHTML = `
            <svg viewBox="0 0 24 24" width="16" height="16"
                fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round"
                stroke-linejoin="round">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L9 17l-4 1 1-4Z"/>
            </svg>
        `;

        botonEditar.title = "Editar tarea";
        botonEditar.setAttribute("aria-label", "Editar tarea");

        botonEditar.addEventListener("click", function(event) {

            event.stopPropagation();


            // CAMPO DE EDICIÓN DEL TEXTO

            const entradaEdicion = document.createElement("input");

            entradaEdicion.type = "text";
            entradaEdicion.value = tarea.texto;
            entradaEdicion.classList.add("entrada-edicion");


            // SELECTOR DE PRIORIDAD

            const selectorEdicion = document.createElement("select");

            selectorEdicion.classList.add("selector-edicion");

            const opcionesPrioridad = [
                { valor: "baja", texto: "BAJA" },
                { valor: "media", texto: "MEDIA" },
                { valor: "alta", texto: "ALTA" }
            ];

            opcionesPrioridad.forEach(function(opcion) {

                const nuevaOpcion = document.createElement("option");

                nuevaOpcion.value = opcion.valor;
                nuevaOpcion.textContent = opcion.texto;

                selectorEdicion.appendChild(nuevaOpcion);

            });

            selectorEdicion.value = tarea.prioridad;


            // BOTÓN GUARDAR

            const botonGuardar = document.createElement("button");

            botonGuardar.type = "button";
            botonGuardar.textContent = "✓";
            botonGuardar.title = "Guardar cambios";

            botonGuardar.addEventListener("click", function(event) {

                event.stopPropagation();

                const nuevoTexto = entradaEdicion.value.trim();

                if (nuevoTexto === "") {
                    entradaEdicion.focus();
                    return;
                }

                tarea.texto = nuevoTexto;

                tarea.prioridad = obtenerPrioridadValida(
                    selectorEdicion.value
                );

                guardarTareas();
                mostrarTareas();

            });


            // BOTÓN CANCELAR

            const botonCancelar = document.createElement("button");

            botonCancelar.type = "button";
            botonCancelar.textContent = "×";
            botonCancelar.title = "Cancelar edición";

            botonCancelar.addEventListener("click", function(event) {

                event.stopPropagation();

                mostrarTareas();

            });


            // REEMPLAZAR ELEMENTOS POR CAMPOS DE EDICIÓN

            contenidoTarea.replaceChild(entradaEdicion, textoTarea);

            contenidoTarea.replaceChild(
                selectorEdicion,
                indicadorBateria
            );

            accionesTarea.innerHTML = "";

            accionesTarea.appendChild(botonGuardar);
            accionesTarea.appendChild(botonCancelar);

            entradaEdicion.focus();
            entradaEdicion.select();


            // EVITAR QUE LOS CLICS COMPLETEN LA TAREA

            entradaEdicion.addEventListener("click", function(event) {
                event.stopPropagation();
            });

            selectorEdicion.addEventListener("click", function(event) {
                event.stopPropagation();
            });


            // EVENTOS DEL CAMPO DE TEXTO

            entradaEdicion.addEventListener("keydown", function(event) {

                event.stopPropagation();

                if (event.key === "Enter") {
                    event.preventDefault();
                    botonGuardar.click();
                }

                if (event.key === "Escape") {
                    mostrarTareas();
                }

            });

        });


        // BOTÓN ELIMINAR

        const botonEliminar = document.createElement("button");

        botonEliminar.type = "button";

        botonEliminar.innerHTML = `
            <svg viewBox="0 0 24 24" width="16" height="16"
                fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round"
                stroke-linejoin="round">
                <path d="M3 6h18"/>
                <path d="M8 6V4h8v2"/>
                <path d="m19 6-1 14H6L5 6"/>
                <path d="M10 11v5"/>
                <path d="M14 11v5"/>
            </svg>
        `;

        botonEliminar.title = "Eliminar tarea";
        botonEliminar.setAttribute("aria-label", "Eliminar tarea");

        botonEliminar.addEventListener("click", function(event) {

            event.stopPropagation();

            tareas.splice(indice, 1);

            guardarTareas();
            mostrarTareas();

        });


        // AGREGAR BOTONES

        accionesTarea.appendChild(botonEditar);
        accionesTarea.appendChild(botonEliminar);


        // AGREGAR ELEMENTOS A LA TAREA

        nuevaTarea.appendChild(contenidoTarea);
        nuevaTarea.appendChild(accionesTarea);


        // COMPLETAR TAREA

        nuevaTarea.addEventListener("click", function() {

            tarea.completada = !tarea.completada;

            guardarTareas();
            mostrarTareas();

        });


        listaTareas.appendChild(nuevaTarea);

    });

    actualizarContador();

}


// =================================
// AGREGAR TAREA
// =================================

function agregarTarea() {

    const texto = entradaTarea.value.trim();
    const prioridad = prioridadTarea.value;

    if (texto === "") {
        entradaTarea.focus();
        return;
    }

    tareas.push({
        texto: texto,
        completada: false,
        prioridad: obtenerPrioridadValida(prioridad)
    });

    guardarTareas();

    mostrarTareas();

    entradaTarea.value = "";
    prioridadTarea.value = "media";

    entradaTarea.focus();

}


// =================================
// FILTROS
// =================================

botonesFiltro.forEach(function(boton) {

    boton.addEventListener("click", function() {

        filtroActual = boton.dataset.filtro;

        botonesFiltro.forEach(function(filtro) {
            filtro.classList.remove("activo");
        });

        boton.classList.add("activo");

        mostrarTareas();

    });

});


// =================================
// EVENTO BOTÓN AGREGAR
// =================================

botonAgregar.addEventListener("click", agregarTarea);


// =================================
// AGREGAR CON ENTER
// =================================

entradaTarea.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        agregarTarea();

    }

});


// =================================
// EVENTO BOTÓN ORDENAR
// =================================

botonOrdenar.addEventListener("click", ordenarPorPrioridad);


// =================================
// INICIAR APLICACIÓN
// =================================

cargarTareas();

mostrarTareas();

actualizarTextoBotonOrdenar();
