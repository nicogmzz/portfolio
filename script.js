let formulario = document.querySelector("#form-contacto");
let confirmacion = document.querySelector("#mensaje-confirmacion");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    let nombre = document.querySelector("#nombre").value;
    let email = document.querySelector("#email").value;
    let mensaje = document.querySelector("#mensaje").value;

    if (nombre === "" || email === "" || mensaje === "") {
        confirmacion.textContent = "Por favor, rellena todos los campos.";
        confirmacion.style.color = "#e11d48";
    } else {
        confirmacion.textContent = "¡Gracias " + nombre + "! Te responderé pronto";
        confirmacion.style.color = "#0d9488";
    }
});