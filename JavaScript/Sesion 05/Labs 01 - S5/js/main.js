console.log("Proceso de compra de su Pastel..");
setTimeout(function(){
    console.log("Compra realizada con exito");
},3000);
console.log("Generando su factura");

//function(a,b){}===(a,b)=>

const miPromesa = new Promise((resolve, reject) => {
    console.log("Creando mi promesa");
    const exito = true;
    if(exito){
        resolve("Operacion Exitosa");
    }else{
        reject("Operacion Fallida");
    }
});

console.log(typeof miPromesa);
console.log(miPromesa);

miPromesa.then((resultado) => {
    console.log("Exito: ", resultado);
}).catch((error) => {
    console.log("Error: ", error);
}).finally(()=> {
    console.log("Proceso Finalizado");
});

Promise.all([miPromesa, miPromesa2]).then((resultado) => {
    console.log("Éxito: ", resultado);
}).catch((error) => {
    console.log("Error: ", error);
}).finally(() => {
    console.log("Proceso finalizado");
});




async function cargarEquiposMundial(){
    const respuesta = await fetch("../data/equipos_mundial_2026.json");
    const datos = await respuesta.json();
    console.log(typeof datos);
    console.log(datos);
    console.table(datos.equipos);
};
 
cargarEquiposMundial();
 
    fetch("../data/equipos_mundial_2026.json").then(r => r.json()).then(data => {
        console.log(typeof data);
        console.log(data);
        console.table(data.grupos);
    });
 