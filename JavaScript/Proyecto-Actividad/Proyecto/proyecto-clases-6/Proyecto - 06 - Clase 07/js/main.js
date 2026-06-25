const mensaje = document.querySelector("#estado");

const productos = document.querySelectorAll(".producto");

const btnDestacar = document.querySelector("#btnDestacar");

const btnLimpiar = document.querySelector("#btnLimpiar");

const btnGuardar = document.querySelector("#btnGuardar");

  
let productoSeleccionado = null;


productos.forEach(function (producto) {

    producto.addEventListener("click", function () {


        productos.forEach(function (item) {
            item.classList.remove("seleccionado");
        });


        producto.classList.add("seleccionado");


        productoSeleccionado = producto;


        mensaje.textContent =
            "Producto seleccionado: " +
            producto.dataset.nombre;

        // Habilitar guardar

        btnGuardar.disabled = false;

    });

});


btnLimpiar.addEventListener("click", function () {

    productos.forEach(function (producto) {
        producto.classList.remove("seleccionado");
        producto.classList.remove("destacado");
    });

    productoSeleccionado = null;

    mensaje.textContent = "Seleccione un producto";

    btnGuardar.disabled = true;

});


btnDestacar.addEventListener("click", function () {

    if (productoSeleccionado === null) {

        mensaje.textContent =
            "Debe seleccionar un producto primero";

        return;
    }

    productoSeleccionado.classList.toggle("destacado");

});


btnGuardar.addEventListener("click", function () {

    if (productoSeleccionado !== null) {

        mensaje.textContent =
            "Producto guardado: " +
            productoSeleccionado.dataset.nombre;

    }

});