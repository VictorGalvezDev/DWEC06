//Creacion del DOM
//---------------------------------------------------------------------------------------------

const container = document.createElement("div")
const cuerpoPrincipal = document.createElement("div")
const cuerpoTitulo = document.createElement("div")
const cuerpoNumeros = document.createElement("div")
const cuerpoFinal = document.createElement("div")
const contenedorNumsSorteo = document.createElement("div")
const sorteo = document.createElement("button")
const titulo = document.createElement("h3")
const aciertos = document.createElement("div")



container.classList.add("container")
cuerpoPrincipal.classList.add("cuerpo-principal")
cuerpoTitulo.classList.add("borde")
cuerpoNumeros.classList.add("borde", "cuerpo-numeros")
cuerpoFinal.classList.add("borde", "cuerpo-final")
aciertos.classList.add("borde")
contenedorNumsSorteo.classList.add("numGanadores")



document.body.append(container)
container.append(cuerpoPrincipal)
cuerpoTitulo.append(titulo)
cuerpoFinal.append(sorteo,contenedorNumsSorteo)
cuerpoPrincipal.append(cuerpoTitulo, cuerpoNumeros, cuerpoFinal,aciertos)

titulo.textContent = "LOTERÍA PRIMITIVA"
sorteo.textContent = "REALIZAR SORTEO"



//numeros
for (i = 1; i <= 49; i++) {
    const num = document.createElement("div")
    num.classList.add("num")
    num.textContent = i
    cuerpoNumeros.append(num)
}


//Funcionalidad
//---------------------------------------------------------------------------------------------

cuerpoNumeros.addEventListener("click", (e) => {
    if (e.target.classList.contains("num")) {
        if (e.target.classList.contains("seleccionado")) {
            e.target.classList.toggle("seleccionado");
        } else {
            if (document.querySelectorAll(".seleccionado").length < 6) {
                e.target.classList.toggle("seleccionado");
            }
        }
    }
})

sorteo.addEventListener("click", () => {
    const numerosGanadores = [numAl(), numAl(), numAl(), numAl(), numAl(), numAl()]
    const seleccionados = document.querySelectorAll(".seleccionado")
    let numAciertos = 0;

    //mostramos los números
    contenedorNumsSorteo.innerText = ""
    numerosGanadores.forEach((num) => {
        const p = document.createElement("p")
        p.textContent = num
        contenedorNumsSorteo.append(p)
    })


    //comprobamos la cantidad de aciertos
    seleccionados.forEach((item) => {
        if (numerosGanadores.includes(parseInt(item.textContent))){
            numAciertos++
        }
    })

    //mostramos mensaje de aciertos
    aciertos.innerText = `Has acertado ${numAciertos} numeros` 
})

const numAl = () => Math.floor(Math.random() * 49) + 1;
