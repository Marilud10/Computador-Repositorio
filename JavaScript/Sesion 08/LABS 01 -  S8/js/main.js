const btnCambiar = document.querySelector("#btnCambiar");
const titulo = document.querySelector("#titulo");

btnCambiar.addEventListener("click", () =>{
    titulo.setAttribute("style", "color: pink");
});


function saludarDesdeHTML() {
    const mensaje = document.querySelector("#mensajeHTML");
    mensaje.textContent = "Hola desde un evento escrito en HTML";
  };

const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = function () {
    mensajePropiedad.textContent = "Hola desde la propiedad onclick";
};

const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", function () {
    mensajeListener.textContent = "Hola desde addEventListener";
});

//const botonEvent = document.querySelector("#botonEvent");
//const mensajeEVENT = document.querySelector("#mensajeEVENT");
//mensajeEVENT.textContent = "Este es el mensaje que deberia aparecer y tambien en la imagen Y NO APARECE";
//botonEvent.addEventListener("click", function (event) {

  //  alert(mensajeEVENT.textContent);
    //console.log(event.type);
    //console.log(event.target);
//});


const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Formulario controlado con JavaScript");
  const dataform = new FormData(formulario);
  console.log(dataform.get("nombre") + dataform.get);
});

document.addEventListener("usuario:agregado", function (event) {
    const usuario = event.detail;
  
    const item = document.createElement("li");
    item.textContent = usuario.nombre + " - " + usuario.email;
    item.classList.add("usuario-destacado");
  
    listaUsuarios.append(item);
  });


  function eventoPersonalizado(nombre, email) {
    const eventoUsuarioAgregado = new CustomEvent("usuario:agregado", {
      detail: {
        nombre: nombre,
        email: email
      }
    });
  document.dispatchEvent(eventoUsuarioAgregado); 
  }
  
  formulario.addEventListener("submit", function (event) {
     eventoPersonalizado(nombre, email);
  
    formulario.reset();
  });


  document.addEventListener("usuario:agregado", function (event) {

    const usuario = event.detail;

    const item = document.createElement("li");

    item.textContent = usuario.nombre + " - " + usuario.email;

    item.classList.add("usuario-destacado");

    listaUsuarios.append(item);

});







function cambiarImagen() {

    const foto = document.getElementById("foto");

    foto.setAttribute("src", "img/1.jpg");

}
function mostrarFrase() {
    document.getElementById("mensaje").textContent =
    "¡Hola! Oprimiste la imagen.";
}