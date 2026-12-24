
/* =================================
   NARE NO HATE.DEV - NAVEGACIÓN
================================= */

const pantallas = document.querySelectorAll(".pantalla");

const enlacesMenu = document.querySelectorAll(".menu a");


// =================================
// CAMBIAR DE PANTALLA
// =================================

function cambiarPantalla(idPantalla) {

    const pantallaSeleccionada = document.getElementById(idPantalla);

    if (!pantallaSeleccionada || !pantallaSeleccionada.classList.contains("pantalla")) {
        return;
    }

    pantallas.forEach(function(pantalla) {
        pantalla.classList.remove("activa");
    });

    pantallaSeleccionada.classList.add("activa");
 
history.replaceState(null, "", "#" + idPantalla);

    enlacesMenu.forEach(function(enlace) {
        enlace.classList.remove("activo");
    });

    const enlaceActivo = document.querySelector(
        '.menu a[href="#' + idPantalla + '"]'
    );

    if (enlaceActivo) {
        enlaceActivo.classList.add("activo");
    }
}


// =================================
// NAVEGACIÓN DEL MENÚ
// =================================

enlacesMenu.forEach(function(enlace) {

    enlace.addEventListener("click", function(evento) {

        evento.preventDefault();

        const destino = enlace.getAttribute("href").substring(1);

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
