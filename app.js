const inputLado = document.getElementById("inputLado");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

inputLado.addEventListener("input", function () {
    let lado = inputLado.value;
    if(isNaN(lado) || lado == "" || lado <= 0){
        inputLado.classList.remove("input-correcto");
        inputLado.classList.add("input-incorrecto");
    }else{
        inputLado.classList.remove("input-incorrecto");
        inputLado.classList.add("input-correcto");
    }
});

btnCalcular.addEventListener("click", function () {
    let lado = inputLado.value;
    if(isNaN(lado) || lado == "" || lado <= 0){
        resultado.classList.remove("mensaje-correcto");
        resultado.classList.add("mensaje-error");
        resultado.textContent = "Ingresa un valor numérico positivo";
    }else{
        resultado.classList.remove("mensaje-error");
        resultado.classList.add("mensaje-correcto");
        let area = lado * lado;
        resultado.textContent = "El área del cuadrado es: "+area;
    }
});