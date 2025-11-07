const numero = parseInt(prompt("Ingresa el numero a calcular su factorial:"));

function factorial(numero) {

    if(numero<0){
        return "No se puede calcular el factorial de un numero negativo";
    } else if(numero === 0  || numero === 1){
        return 1;
    }    else {
        let resultado = 1;
        for(i= numero; i > 1; i--){
            resultado = resultado * i;
        }
        return resultado;
    }
}

alert(`El factorial de ${numero} es: ${factorial(numero)}`);