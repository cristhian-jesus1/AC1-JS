function saludar() 
{
    console.log("HOLA");
}


let persona = "cristhian" ;
function saludarPersona(persona) 
{
    return "HOLA, " + persona;
}
console.log(saludarPersona)

function esPar() 
{
    let numero = Number(entrada1.value);

    if (numero %2==0) 
    {
        console.log("Par");
    }else{
        console.log("Impar");
    }
}

function calcularCualificacion()
{
    let nota = Number(entrada2.value);
    if (nota<5) console.log("Insuficiente");
    else if(nota < 7) console.log("Bien");
    else if (nota < 9) console.log("Notable");
    else console.log("Execelente");
}

function suma() {
    let numero1 = Number(entrada3.value);
    let numero2 = Number(entrada4.value);

    let resultado = numero1 + numero2;

    console.log(resultado)
}

function cuentaAtras() {
    let numero = Number(entrada5.value)

    for(let i = numero; i>= 0; i--)
        {
            console.log(i)
        }
}


function deletrearPalabra() 
{
    let palabra = prompt("Escribe palabra");
    for (let i = 0; i>=palabra.length; i++)
        {
            console.log(palabra[i])
        }
}