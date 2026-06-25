const formulario = document.querySelector("#formulario");
const fd = new FormData(formulario);
console.log(fd.get("nombre"));
fd.append("id", 1);
console.log(fd.get("id"));
fd.delete("id");
console.log(fd.get("id"));

formulario.addEventListener("submit", function(event){
    event.preventDefault();

    const datos = new FormData (formulario);
    console.log(datos.get("nombre"));
    console.log(datos.get("email"));

    fetch("/api", {
        method: "POST",
        body: datos,
    });
})

