function calcularArea(){

let largura = Number(document.getElementById("largura").value);
let comprimento = Number(document.getElementById("comprimento").value);

let area = largura * comprimento;

document.getElementById("resultado").innerHTML =
`Área: ${area} m²`;

}