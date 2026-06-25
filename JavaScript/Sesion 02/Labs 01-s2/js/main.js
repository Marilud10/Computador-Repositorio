console.log ("Sesion 2 - Laboratorio 1")
console.log ("------------------------")

const edad = 43;
const activo = true;

console.log(edad > 18);
console.log(edad >= 18 && activo);


///////////////////////////////////////////

if (edad < 18){
    console.log("Menor de edad");
} else if (edad > 18 && edad <30 ){
    console.log("Adolecente");
}else {
    console.log("Mayor de edad");
}

//////////////////////////////////////////

const metodoDePago = "TRANSFERENCIA";

switch (metodoDePago){
    case ("EFECTIVO"):
        console.log("PAGO INGRESO EN EFECTIVO"); break;
    case ("TARJETA_CREDITO"):
        console.log("PAGO CON TARJETA"); break;
    case ("TRANSFERENCIA"):
        console.log("PAGO INGRESO EN TRASFERENCIA"); break;
    default: 
        console.log("METODO DE PAGO NO VALIDO");
}

///////////////////////////////////////////

console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);

for(let i =1; i<- 5; i ++) {
    console.log("for" + i);
};
const productos = ["Mouse","Teclado", "Monitor"]
for (let i = 0; i < productos.length; i++){
    console.log(productos[i]);
}

//////////////////////////////////////////

function evaluarNotas(nota){
    if(nota>= 3){
        return"Aprobado";
    } else {
        return"Reprobado";
    };
}
console.log(evaluarNotas(3));

/////////////////////////////////////////////

