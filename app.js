// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.

//variable para amigos 
const listaAmigos = [];
const inputAmigo = document.getElementById("amigo");
const ulListaAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");

//funcion para agregar amigos
function agregarAmigo() {
    if (inputAmigo.value === "") {
        alert("Por favor ingresa un nombre");
        return;
    } else {
        listaAmigos.push(inputAmigo.value);
        console.log(listaAmigos);    //--> para verificar en consola
        ulListaAmigos.innerHTML = ulListaAmigos.innerHTML + `<li>${inputAmigo.value}</li>`;
        inputAmigo.value = "";
    }

}

function sortearAmigo(){
    console.log("Sorteando amigo..."); //--> para verificar en consola
    if (listaAmigos.length < 2) {
        alert("Necesitas al menos 2 amigos para sortear");
        return;
    }else {
        const indiceAmigo = Math.floor(Math.random() * listaAmigos.length);
        const amigoSorteado = listaAmigos[indiceAmigo];
        alert(`Tu amigo secreto es: ${amigoSorteado}`);
        ulResultado.innerHTML = `Tu amigo secreto es: <strong>${amigoSorteado}</strong>`;
    }

}