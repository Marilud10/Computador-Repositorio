
const mensaje = document.querySelector("#mensaje");

const btnTextContent = document.querySelector("#btnTextContent");
const btnInnerHTML = document.querySelector("#btnInnerHTML");
const btnLimpiar = document.querySelector("#btnLimpiar");

const btnAlternar = document.querySelector("#btnAlternar");
const btnVerificar = document.querySelector("#btnVerificar");
const btnReemplazarClase = document.querySelector("#btnReemplazarClase");

function textContent() {
    mensaje.textContent = "Holi Mary <strong/> DOM <strong> con TextContent";
    mensaje.classList.add("resultado-texto");
    mensaje.classList.remove("resultado-html");
    mensaje.classList.remove("resultado-limpio");

}
btnTextContent.addEventListener("click", textContent);


btnInnerHTML.addEventListener ("click", function(){
    mensaje.innerHTML = "Tengo hambre, Quiero una Galleta..."
    mensaje.classList.remove("resultado-texto");
    mensaje.classList.add("resultado-html");
    mensaje.classList.remove("resultado-limpio");
});

btnLimpiar.addEventListener("click", function(){
    mensaje.textContent = "";
    mensaje.classList.remove("resultado-texto");
    mensaje.classList.remove("resultado-html");
    mensaje.classList.add("resultado-limpio");
});

function alterarMensaje (){
    mensaje.classList.toggle("oculto");
}
btnAlternar.addEventListener("click", alterarMensaje);

function verificarClase () {
    if (mensaje.classList.contains("resultado html")){
        alert("El mensaje tiene estilo innerHTML");
    } else {
        console.warn("El mensaje NO tiene estilo innerHTML")
    };
}
btnVerificar.addEventListener("click", verificarClase);

function reemplazarClase (){
    if (mensaje.classList.contains("resultado-texto")){
        mensaje.classList.replace("resultado-texto", "resultado-html")
        mensaje.innerHTML = "Ahora el mensaje cambio de estilo";
    } else {
        alert ("Primero usa el boton TextConet para aplicar la clase");
    }
}
btnReemplazarClase.addEventListener("click", reemplazarClase);

