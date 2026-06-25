const contendorProductos = document.querySelector("#contenedor-productos");
const titulo = document.querySelector("#titulo");

const btnAppend = document.querySelector("#btnAppend");
const btnPreprepend = document.querySelector("#btnPreprepend");
const btnBefore = document.querySelector("#btnBefore");
const btnAfter = document.querySelector("#btnAfter");

const btnRemove = document.querySelector("#btnRemove");
const btnReplaceChildren = document.querySelector("#btnReplaceChildren");
const btnReplaceWith = document.querySelector("#btnReplaceWith");


//Remover

btnRemove.addEventListener("click", function () {
    const primerProducto = document.querySelector(".producto");
  
    if (primerProducto) {
      primerProducto.remove();
    } else {
      console.warn("No hay productos para eliminar");
    }
  });


//Remplazar hijo

  
  btnReplaceChildren.addEventListener("click", function () {
    const nuevoProducto1 = document.createElement("article");
    nuevoProducto1.textContent = "Nuevo producto: Monitor";
    nuevoProducto1.classList.add("producto-destacado");
  
    const nuevoProducto2 = document.createElement("article");
    nuevoProducto2.textContent = "Nuevo producto: Impresora";
    nuevoProducto2.classList.add("producto-destacado");
  
    contendorProductos.replaceChildren(nuevoProducto1, nuevoProducto2);
  });
  
//btnReplaceWith

  btnReplaceWith.addEventListener("click", function () {
    const primeraTarjeta = contendorProductos.firstElementChild;
  
    if (primeraTarjeta) {
      const nuevaTarjeta = document.createElement("article");
      nuevaTarjeta.textContent = "Tarjeta reemplazada: Producto Premium";
      nuevaTarjeta.classList.add("producto-destacado");
  
      primeraTarjeta.replaceWith(nuevaTarjeta);
    } else {
      console.warn("No hay tarjeta para reemplazar");
    }
  });












btnAppend.addEventListener("click", function () {
    const producto = document.createElement("article");
    producto.textContent = "Producto agregado al final: Mouse";
    producto.classList.add("producto");
    contendorProductos.append(producto);
  });
  
  // Event Listener para btnPrepend

  btnPreprepend.addEventListener("click", function () {
    const producto = document.createElement("article");
    producto.textContent = "Producto agregado al Principio: Mouse";
    producto.classList.add("producto");
    contendorProductos.prepend(producto);
  });  

  // Event Listener para btnBefore
  btnBefore.addEventListener("click", function () {
    const mensaje = document.createElement("p");
    mensaje.textContent = "Mensaje insertado antes del título";
    mensaje.classList.add("mensaje");
    titulo.before(mensaje);
  });
  
  // Event Listener para btnAfter
  btnAfter.addEventListener("click", function () {
    const mensaje = document.createElement("p");
    mensaje.textContent = "Mensaje insertado despues del título";
    mensaje.classList.add("mensaje");
    titulo.after(mensaje);
  });
  