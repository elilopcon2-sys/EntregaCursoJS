// Botones de navegación
const btnRegistro = document.getElementById("btn-pestaña-registro")
const btnResultado = document.getElementById("btn-pestaña-resultados")
// Secciones del formulario
const seccionRegistrar = document.getElementById('seccion-registrar')
const seccionResultados = document.getElementById('seccion-resultados')
// Clic en la pestaña 1 (Registrar)
btnRegistro.onclick = () => {
    btnRegistro.classList.add('activo')
    btnResultado.classList.remove('activo')
    seccionRegistrar.style.display = 'block'
    seccionResultados.style.display = 'none'}
// Clic en la pestaña 2 (Resultados)
 btnResultado.onclick = () => {
    btnResultado.classList.add('activo')
    btnRegistro.classList.remove('activo')
    seccionResultados.style.display = 'block'
    seccionRegistrar.style.display = 'none'}

const formRegistro = document.getElementById('form-registro')
const inputNumero = document.getElementById('numero-muestra')
const inputFecha = document.getElementById('fecha-fundida')
const inputResistencia = document.getElementById('resistencia')
const inputElemento = document.getElementById('elemento')

// Función para calcular fechas 
const calcularFechasFalla = (fechaFundida, edades) => {
    let alertas = []    
    for (const edad of edades) {
        const fechaCalculada = new Date(fechaFundida + 'T00:00')
        fechaCalculada.setDate(fechaCalculada.getDate() + edad)
        const fechaFallaTexto = fechaCalculada.toISOString().split('T')[0]
         alertas.push({
            edadEnsayo: edad,
            fechaPrensa: fechaFallaTexto
        })
    }    
    return alertas 
}
// Función de Rgistro de muestras
const procesarRegistroMuestra = (evento) => {
    evento.preventDefault()    
    const numero = parseInt(inputNumero.value)
    const fechaFundida = inputFecha.value
    const resistencia = parseFloat(inputResistencia.value)
    const elemento = inputElemento.value      
    const checkboxes = document.querySelectorAll('.edad-check')
    let edadesSeleccionadas = []    
    for (const casilla of checkboxes) {
        if (casilla.checked) {
        edadesSeleccionadas.push(parseInt(casilla.value))
    }
}           
const alertasProgramadas = calcularFechasFalla(fechaFundida, edadesSeleccionadas)
        
    console.log("Consecutivo:", numero)
    console.log("Fecha de Fundida:", fechaFundida)
    console.log("Elemento vaciado:", elemento)
    console.log("Resistencia base:", resistencia)
    console.log("Alertas de Laboratorio Programadas:", alertasProgramadas)
}
formRegistro.addEventListener('submit', procesarRegistroMuestra)