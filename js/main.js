
/* =================================
   NARE NO HATE.DEV - NAVEGACIÓN
================================= */

// Seleccionamos todas las pantallas
const pantallas = document.querySelectorAll(".pantalla");

// Seleccionamos las opciones del menú
const enlacesMenu = document.querySelectorAll(".menu a");


// =================================
// CAMBIAR DE PANTALLA
// =================================

function cambiarPantalla(idPantalla) {

    // Buscamos la pantalla seleccionada
    const pantallaSeleccionada = document.getElementById(idPantalla);

    // Comprobamos que exista
    if (!pantallaSeleccionada || !pantallaSeleccionada.classList.contains("pantalla")) {
        return;
    }

    // Ocultamos todas las pantallas
    pantallas.forEach(function(pantalla) {
        pantalla.classList.remove("activa");
    });

    // Mostramos la pantalla seleccionada
    pantallaSeleccionada.classList.add("activa");
 
    // Actualizamos la dirección URL
history.replaceState(null, "", "#" + idPantalla);

    // Quitamos la selección anterior del menú
    enlacesMenu.forEach(function(enlace) {
        enlace.classList.remove("activo");
    });

    // Buscamos el enlace correspondiente
    const enlaceActivo = document.querySelector(
        '.menu a[href="#' + idPantalla + '"]'
    );

    // Marcamos el enlace seleccionado
    if (enlaceActivo) {
        enlaceActivo.classList.add("activo");
    }
}


// =================================
// NAVEGACIÓN DEL MENÚ
// =================================

enlacesMenu.forEach(function(enlace) {

    enlace.addEventListener("click", function(evento) {

        // Evitamos el desplazamiento automático
        evento.preventDefault();

        // Obtenemos el destino del enlace
        const destino = enlace.getAttribute("href").substring(1);

        // Cambiamos de pantalla
        cambiarPantalla(destino);

    });

});


// =================================
// BOTÓN VOLVER AL MENÚ
// =================================

const enlacesVolver = document.querySelectorAll(
    '.pantalla a[href="#inicio"]'
);

enlacesVolver.forEach(function(enlace) {

    enlace.addEventListener("click", function(evento) {

        evento.preventDefault();

        cambiarPantalla("inicio");

    });

});

// =================================
// RESTAURAR PANTALLA AL CARGAR
// =================================

window.addEventListener("DOMContentLoaded", function() {

    const pantallaGuardada = window.location.hash.substring(1);

    if (pantallaGuardada) {
        cambiarPantalla(pantallaGuardada);
    } else {
        cambiarPantalla("inicio");
    }

});
