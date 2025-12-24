//Creacion del DOM
//---------------------------------------------------------------------------------------------

const container = document.createElement("div")
const carcasa = document.createElement("div")
const inputContainer = document.createElement("div")
const input = document.createElement("input")
const panel = document.createElement("div")
const botonBorrar = document.createElement("div")
const botonValidar = document.createElement("div")
const mensajes = document.createElement("h1")


container.classList.add("container")
carcasa.classList.add("carcasa")
inputContainer.classList.add("input-container")
input.classList.add("borde")
panel.classList.add("panel")
botonBorrar.classList.add("boton", "borde", "b")
botonValidar.classList.add("boton", "borde", "boton-validar")

botonValidar.textContent = "validar"
botonBorrar.textContent = "C"
input.type = "password"



document.body.append(container)
container.append(carcasa)
container.append(mensajes)

carcasa.append(inputContainer)
carcasa.append(panel)
inputContainer.append(input)


const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
numeros.sort(() => Math.random() - 0.5);

numeros.forEach((num) => {
    const boton = document.createElement("div")
    boton.classList.add("boton", "borde", "azul")
    boton.textContent = num;
    panel.append(boton)
})

panel.append(botonBorrar)
panel.append(botonValidar)



// Funcionalidad
//---------------------------------------------------------------------------------------------

carcasa.addEventListener("click", (e) => {
    const codigoCorrecto = /9999/

    if (e.target.classList.contains("azul")) {
        input.value += e.target.textContent
    }

    if (e.target.classList.contains("b")) {
        input.value = input.value.slice(0, -1);
    }

    if (e.target.classList.contains("boton-validar")) {
        
        if (input.value.length == 4) {
            if (codigoCorrecto.test(input.value)) {          
                mensajes.style.color = "green"
                mensajes.textContent = "Codigo correcto"
            } else {
                mensajes.style.color = "red"
                mensajes.textContent = "Codigo incorrecto"

            }
        } else {
            mensajes.style.color = "red"
            mensajes.textContent = "Error: El código debe contener solo 4 dígitos!"
        }
    }
})

