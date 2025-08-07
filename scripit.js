// variaveis
var apagada = document.getElementById("apagada")
var acesa = document.getElementById("acesa")
var interrupitorOff = document.getElementById("interrupitor-off")
var interrupitorOn = document.getElementById("interrupitor-on")
let emExecucao = false;
let ultimaFoiFuncao1 = false;

function ligar(){
    if (emExecucao) return;
  emExecucao = true;

    apagada.style.display = "none"
    acesa.style.display = "flex"
    interrupitorOff.style.display = "none"
    interrupitorOn.style.display = "flex"
    document.body.style.backgroundColor =  "yellow"

    emExecucao = false;
}

function desligar(){
    if (emExecucao) return;
  emExecucao = true;

    apagada.style.display = "block"
    acesa.style.display = "none"
    interrupitorOff.style.display = "block"
    interrupitorOn.style.display = "none"
    document.body.style.backgroundColor =  "darkgrey"


    emExecucao = false;
}

function ligardesligar(){
    if (ultimaFoiFuncao1) {
    ligar();
  } else {
    desligar();
  }
  ultimaFoiFuncao1 = !ultimaFoiFuncao1;
}
