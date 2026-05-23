// Botones de navegación
const btnRegistro = document.getElementById("btn-pestaña-registro")
const btnResultado = document.getElementById("btn-pestaña-resultados")
// Secciones del formulario
const seccionRegistrar = document.getElementById('seccion-registrar')
const seccionResultados = document.getElementById('seccion-resultados')











// // Captura del formulario completo
// const formulario = document.getElementById('form-concreto')

// // Captura de cada casilla de entrada (Inputs) y el selector (Select)
// const inputNumero = document.getElementById('numero-muestra')
// const inputResistencia = document.getElementById('resistencia')
// const inputResultado = document.getElementById('resultado-laboratorio')
// const selectEdad = document.getElementById('edad-muestra')

// formulario.addEventListener('submit', function(evento) {
//     evento.preventDefault()
//     const numero = parseInt(inputNumero.value)
//     const resistencia = parseFloat(inputResistencia.value)
//     const resultado = parseFloat(inputResultado.value)
//     const edad = parseInt(selectEdad.value)
//     const porcentaje = ((resultado / resistencia) * 100).toFixed(1)       
//    })

//    let estado = ""  
// if (edad === 28 && porcentaje >= 100) {
//     estado = "Cumple con f'c"
// } 
// else if (edad === 28 && porcentaje < 100) {
//     estado = "Alerta: Resistencia Baja"
// } 
// else {
//     estado = "En evaluación (Edad intermedia)"
// }