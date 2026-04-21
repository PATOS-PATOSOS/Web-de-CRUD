// Declaración de variables
let listaInscripciones = []
let indiceEdicion = null // Esta variable controlará si estamos editando

const campoNombrePersona = document.getElementById('nombrePersona')
const campoActividadSeleccionada = document.getElementById('actividadSeleccionada')
const botonGuardar = document.getElementById('botonGuardar')
const cuerpoTablaInscripciones = document.getElementById('cuerpoTablaInscripciones')

botonGuardar.addEventListener('click', guardarInscripcion)

// función principal (C y U de CRUD)
function guardarInscripcion() {
    const nombrePersona = campoNombrePersona.value.trim()
    const actividadSeleccionada = campoActividadSeleccionada.value
    const turnoMarcado = document.querySelector("input[name='turnoActividad']:checked")

    if (nombrePersona === "" || actividadSeleccionada === "" || !turnoMarcado) {
        alert('Todos los campos son obligatorios')
        return
    }

    const turnoSeleccionado = turnoMarcado.value
    const inscripcion = {
        nombre: nombrePersona,
        actividad: actividadSeleccionada,
        turno: turnoSeleccionado
    }

    if (indiceEdicion !== null) {
        // Estamos editando (Update)
        listaInscripciones[indiceEdicion] = inscripcion
        indiceEdicion = null
        botonGuardar.innerText = "Añadir inscripción"
        botonGuardar.classList.replace("btn-warning", "btn-info")
    } else {
        // Estamos creando (Create)
        listaInscripciones.push(inscripcion)
    }

    limpiarFormulario()
    mostrarInscripciones()
}

// R de Read
function mostrarInscripciones() {
    cuerpoTablaInscripciones.innerHTML = ""

    listaInscripciones.forEach((inscripcion, indice) => {
        cuerpoTablaInscripciones.innerHTML += `
            <tr>
                <td>${inscripcion.nombre}</td>
                <td>${inscripcion.actividad}</td>
                <td>${inscripcion.turno}</td>
                <td>
                    <button class="btn btn-warning" onclick="cargarDatos(${indice})">Editar</button>
                    <button class="btn btn-danger" onclick="borrarInscripcion(${indice})">Borrar</button>
                </td>
            </tr>
        `
    })
}

// Función para cargar los datos en el formulario
function cargarDatos(indice) {
    const inscripcion = listaInscripciones[indice]
    
    campoNombrePersona.value = inscripcion.nombre
    campoActividadSeleccionada.value = inscripcion.actividad
    
    // Marcar el radio button correspondiente
    document.querySelector(`input[name='turnoActividad'][value='${inscripcion.turno}']`).checked = true
    
    // Cambiamos el estado global
    indiceEdicion = indice
    botonGuardar.innerText = "Actualizar inscripción"
    botonGuardar.classList.replace("btn-info", "btn-warning")
}

// D de Delete
function borrarInscripcion(indice){
    if(confirm("¿Estás seguro de que quieres borrar esta inscripción?")) {
        listaInscripciones.splice(indice, 1)
        mostrarInscripciones()
    }
}

function limpiarFormulario() {
    campoNombrePersona.value = ""
    campoActividadSeleccionada.value = ""
    document.querySelectorAll("input[name='turnoActividad']").forEach(radio => {
        radio.checked = false
    })
    indiceEdicion = null
    botonGuardar.innerText = "Añadir inscripción"
    botonGuardar.classList.replace("btn-warning", "btn-info")
}   