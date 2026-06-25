console.log("A-Inicio");
function Tarea() {
    console.log("B-Desarrollo");
};

Tarea();
console.log("C-Final Tarea");
 //////////////////////
console.log("-------------------------")

setTimeout(function(){
    console.log('Pasaron 5 segundos');
}, 5000);
console.log("Paso 3");

///////////////////////

function paso2 (){
    console.log('Pasaron 10 segundos');
};
console.log("Paso 1");

setTimeout(paso2, 3000);
 console.log("paso 3");

 console.log("hola");

function hola() {
    for (let i = 0; i < 100; i++) {
        return "hola";
    }
}

hola();

console.log("hola");

const a = 1;

// /////////////////////////////////////////////////////////////////

//for (let i = 3000; i < 3010; i++) {
    //setTimeout(function () {
     //   console.log("pasaron", i, "segundos");
    //}, i);
//}

// /////////////////////

function suma(num1, num2) {
    return console.log(num1 + num2);
}

function restar(num1, num2) {
    return console.log(num1 - num2);
}

function mul(num1, num2) {
    return console.log(num1 * num2);
};

function realizarOperacion (num1, num2, operacionCallback){
    console.log(operacionCallback);
    operacionCallback(num1,num2);
};

realizarOperacion(2,4, suma);
realizarOperacion(10,2, restar);
realizarOperacion(20,1, mul);


//////////////////////////////////

setTimeout(function(){
    console.log("Paso1");
    setTimeout(function(){
        console.log("paso2");
        setTimeout(function(){
            console.log("paso3");
        }, 3000);
    }, 2000);
}, 1000);