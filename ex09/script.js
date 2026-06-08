function calcularDias(){

let idade = Number(document.getElementById("idade").value);

let dias = idade * 365;

document.getElementById("resultado").innerHTML =
`Você viveu aproximadamente ${dias} dias`;

}