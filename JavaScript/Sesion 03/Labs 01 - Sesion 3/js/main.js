const flores = {
    nombre: "Margaritas",
    tipo: "Planta herbácea perenne ornamental",
    valor: 7000,
    mensaje: function () {
        console.log ("Bienvenido, quiere ver las flores? actualmente solo tenemos " + this.nombre, "Y su valor es " + this.valor);
    }
};

console.log(flores.nombre);
console.log(flores.tipo);
console.log(flores["valor"]);
flores.mensaje();


console.log("---------------------------")

Json = JSON.stringify(flores);
console.log("JASON- ", JSON.stringify(flores));
console.log("OBJETO- ", JSON.parse(Json));

console.log("---------------------------")

console.log(Object.keys(flores));
console.log(Object.values(flores));

const a = {x: 1};
const b = {y: 2};
const c = {y: 2};
console.log(a);
console.log(b);
console.log(Object.assign(a,b));
console.log(Object.assign(b, c));

console.log("----------------------------")

const usuario = {
    id: 1,
    nombre: "Mary",
    apellido: "Prada",
};
console.log(usuario.id);
console.log(usuario.nombre);
const { id, nombre } =  usuario; 

const system = {
    so: "Lynux",
    software: "tech",
    ...usuario
};
console.log(system);

console.log("------------------------------")


const notas = [3.5, 4.2, 2.8, 5.0];

console.log(notas[0]); 
console.log(notas[1]); 

notas.push(4); 
console.log(notas);

notas.pop(); 
console.log(notas);

const precios = [10000, 20000, 30000];

const preciosConIva = precios.map(precio => precio * 1.19);


console.log(preciosConIva);

const mayoresA20000 = preciosConIva.filter(
    preciosConIva => preciosConIva > 20000
);

console.log(mayoresA20000);

const total = precios.reduce(
    (acumulador, precio) => acumulador + precio,
    0
);

console.log(total);
console.log(precios.includes(10000));


console.log("----------------------------")
 // Set t Map

const listSet = new Set ([1, 2, 2, 3,]);
const notasSet = new Set (notas);
console.log(listSet);
listSet.add(4);
console.log(listSet);
console.log(notasSet);

const map = new Map();
map.set("Nombre", "Javier");
map.set("Nombre1", "Javier");
map.set("Edad", 19);
console.log(map);

console.log("--------------------------------")

//FormData

