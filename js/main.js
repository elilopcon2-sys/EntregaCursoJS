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
// Se declara la función de forma independiente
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
}
formRegistro.addEventListener('submit', procesarRegistroMuestra)