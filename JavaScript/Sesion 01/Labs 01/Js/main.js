console.log("Bienvenidos a JavaScript");

const valor1 = 1;
let edad = 18;
edad = 30; 
const texto = "JavaScript/Marilud";
let flag_menor_edad = true;

console.log(edad);
console.log(valor1);
console.log(typeof valor1);
console.log(typeof texto);
console.log/typeof flag_menor_edad;
console.log(saludar());
console.log(typeof saludar());
console.log("subtotal");
console.log("aplicaDescuento");


const precio = 50000;
const cantidad = 2;
const subtotal = precio * cantidad;
const aplicaDescuento = subtotal >= 100000; 

const precioTexto = "15000";
const total = Number(precioTexto) * 3; 
console.log(total);
console.log(Number("hola"));

const producto = "teclado Gamer";

producto.trim();
producto.toUpperCase();
producto.includes("Gamer");
producto.trim().slice(0,7);

const tecnologia = ["HTML", "CSS", "JavaScript"];

console.log(tecnologia[0]);
console.log(tecnologia.length);
console.log(tecnologia.includes("JavaScript"));




function saludar (){
    salida = "Hola";
    return salida;
}



const Datos = {
    nombre: "Marilud",
    edad: 28,
    profesion: "Diseñadora"

}

console.log(Datos.nombre);
console.log(Datos.edad);
console.log(Datos.profesion);




