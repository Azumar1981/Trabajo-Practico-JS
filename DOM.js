//ejercicio 9:
//Cambiar texto del titulo
function cambiarTexto() {
    document.getElementById("titulo").innerText = "Hola mundo con JavaScript";
    
    
}

//ejercicio 10:
//Cambiar color del titulo y centrar
function cambiarEstilo() {
    const titulo = document.getElementById("titulo");
    titulo.style.color = "red";
    titulo.style.textAlign = "center";
}

//ejercicio 11:
//Crear div
function crearDiv() {
    const nuevoDiv = document.createElement("div");
    nuevoDiv.innerText = "JavaScript permite crear paginas dinamicas";
    nuevoDiv.style.backgroundColor = "red";
    nuevoDiv.style.color = "white";
    nuevoDiv.style.textAlign = "center";
    nuevoDiv.style.padding = "10px";
    nuevoDiv.style.marginTop = "10px";
    document.body.appendChild(nuevoDiv);
}

document.getElementById("btnCambiarTexto").addEventListener("click", cambiarTexto);
document.getElementById("btnCambiarEstilo").addEventListener("click", cambiarEstilo);
document.getElementById("btnCrearDiv").addEventListener("click", crearDiv);