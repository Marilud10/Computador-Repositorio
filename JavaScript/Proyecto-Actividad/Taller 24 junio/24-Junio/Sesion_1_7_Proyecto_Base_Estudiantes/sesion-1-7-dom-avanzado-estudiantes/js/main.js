// SESIÓN 1.7 - Manipulación Avanzada del DOM
// Proyecto base para estudiantes

const btnCargar = document.querySelector("#btn-cargar");
const btnAgregarFinal = document.querySelector("#btn-agregar-final");
const btnAgregarInicio = document.querySelector("#btn-agregar-inicio");
const btnAviso = document.querySelector("#btn-aviso");
const btnResumen = document.querySelector("#btn-resumen");
const btnReemplazarPrimera = document.querySelector("#btn-reemplazar-primera");

const resumen = document.querySelector("#resumen");
const panelEquipos = document.querySelector("#panel-equipos");
const listaEquipos = document.querySelector("#lista-equipos");

function crearTarjetaEquipo(equipo) {
const tarjeta = document.createElement("article");
    tarjeta.classList.add("card-equipo");
    if (equipo.destacado) {
        tarjeta.classList.add("destacado");
    }

const titulo = document.createElement("h3");
const info1 = document.createElement("p");
const info2 = document.createElement("p");

titulo.textContent = equipo.nombre;
info1.textContent = `País: ${equipo.pais}`;
info2.textContent = `Grupo: ${equipo.grupo}`;

const btnEliminar = document.createElement ("button");
btnEliminar.textContent = "Eliminar";

btnEliminar.addEventListener("click", () => {
  tarjeta.remove();
});

tarjeta.append(
  titulo,
  info1,
  info2,
  btnEliminar,
);
return tarjeta;
}

async function cargarEquipos() {
  try { 
    const respuesta = await fetch("data/equipos.json");
    const datos = await respuesta.json();

    listaEquipos.replaceChildren();

    datos.equipos.forEach(equipo => {

      const tarjeta = crearTarjetaEquipo(equipo);

      listaEquipos.append(tarjeta);

    });

    actualizarResumen();

  } catch (error) {
    console.error("Error al cargar equipos:", error);
  }
}

function agregarEquipoAlFinal() {

  const equipo = {
    nombre: "Brasil",
    pais: "Brasil",
    grupo: "B",
    destacado: false
  };

  const tarjeta = crearTarjetaEquipo(equipo);

  listaEquipos.append(tarjeta);
}

function agregarEquipoAlInicio() {
    const equipo = {
    nombre: "Argentina",
    pais: "Argentina",
    grupo: "A",
    destacado: true
  };

  const tarjeta = crearTarjetaEquipo(equipo);

  listaEquipos.prepend(tarjeta);
}

function insertarAviso() {
    const aviso = document.createElement("p");

  aviso.classList.add("aviso");

  aviso.textContent = "⚠ Nuevos equipos disponibles";

  panelEquipos.before(aviso);
}

function actualizarResumen() {
 const total = listaEquipos.children.length;

  const mensaje = document.createElement("p");

  mensaje.textContent = `Total de equipos: ${total}`;

  resumen.replaceChildren(mensaje);
}

function reemplazarPrimeraTarjeta() {

  const nuevoEquipo = {
    nombre: "Colombia",
    pais: "Colombia",
    grupo: "C",
    destacado: true
  };

  const nuevaTarjeta = crearTarjetaEquipo(nuevoEquipo);

  primeraTarjeta.replaceWith(nuevaTarjeta);
}

btnCargar.addEventListener("click", cargarEquipos);
btnAgregarFinal.addEventListener("click", agregarEquipoAlFinal);
btnAgregarInicio.addEventListener("click", agregarEquipoAlInicio);
btnAviso.addEventListener("click", insertarAviso);
btnResumen.addEventListener("click", actualizarResumen);
btnReemplazarPrimera.addEventListener("click", reemplazarPrimeraTarjeta);
