// Variable global para las mmuestras
let muestras = []
const contenedorAlerta = document.getElementById('contenedor-alerta')
// FUNCIÓN CON FETCH: Carga los datos iniciales de la base de datos JSON
const cargarDatosIniciales = () => {
    const datosLocales = localStorage.getItem('muestrasObra')      
    if (datosLocales) {      
        muestras = JSON.parse(datosLocales)             
    } else {           
        fetch('./db/muestras.json')
            .then((respuesta) => {            
                return respuesta.json()
            })
            .then((datosJSON) => {
                muestras = datosJSON                
                localStorage.setItem('muestrasObra', JSON.stringify(muestras))  
                       
            })
            .catch((error) => {
             contenedorAlerta.innerHTML = `
                    <div style="background-color: #f8d7da; color: #721c24; padding: 15px; border: 1px solid #f5c6cb; border-radius: 5px; margin-bottom: 20px; font-weight: bold;">
                        ⚠️ Error de conexión: No se pudo cargar la base de datos inicial. Por favor, contacte al administrador de la obra.
                    </div>
                `              
            })
    }
}
cargarDatosIniciales()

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
// Captura de elementos del DOM
const formRegistro = document.getElementById('form-registro')
const inputNumero = document.getElementById('numero-muestra')
const inputFecha = document.getElementById('fecha-fundida')
const inputResistencia = document.getElementById('resistencia')
const inputElemento = document.getElementById('elemento')
const tablaMuestrasBody = document.getElementById('lista-muestras-tabla')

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
// Función de Registro de muestras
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
if (edadesSeleccionadas.length === 0) {
        Swal.fire({
            title: '¡Falta información!',
            text: 'Por favor, seleccione al menos una edad a fallar (7, 28 o 56 días).',
            icon: 'warning',
            confirmButtonText: 'Entendido',
            confirmButtonColor: '#3085d6' 
        })
        return 
    }           
const alertasProgramadas = calcularFechasFalla(fechaFundida, edadesSeleccionadas) 
    const nuevaMuestra = {
        id: numero,
        fechaFundida: fechaFundida,
        elemento: elemento,
        resistenciaDiseno: resistencia,
        estado: "registrado",
        alertas: alertasProgramadas
    }
    muestras.push(nuevaMuestra)   
    formRegistro.reset()
}
formRegistro.addEventListener('submit', procesarRegistroMuestra)

// Render de las muestras 

const renderizarMuestras = () => {    
    tablaMuestrasBody.innerHTML = ''  
    
    muestras.forEach((muestra) => {      
       let textoAlertas = ''       
        
        muestra.alertas.forEach((alerta) => {
            textoAlertas += `• ${alerta.edadEnsayo}días (${alerta.fechaPrensa}) <br>`
        })       
        
        const fila = document.createElement('tr')
        fila.innerHTML = `
            <td style="padding: 10px; font-weight: bold;">#${muestra.id}</td>
            <td style="padding: 10px;">${muestra.fechaFundida}</td>
            <td style="padding: 10px;">${muestra.elemento}</td>
            <td style="padding: 10px;">${muestra.resistenciaDiseno} MPa</td>
            <td style="padding: 10px;">
                <span style="background-color: #d1ecf1; color: #0c5460; padding: 3px 8px; border-radius: 3px; font-size: 12px;">
                    ${muestra.estado.toUpperCase()}
                </span>
            </td>
            <td style="padding: 10px; font-size: 13px; color: #555;">${textoAlertas}</td>
        `    
        tablaMuestrasBody.appendChild(fila)
    })
}
renderizarMuestras()