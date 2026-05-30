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
const btnEnvio = document.getElementById("btn-navegacion-envios")
// Secciones del formulario
const seccionRegistrar = document.getElementById('seccion-registrar')
const seccionResultados = document.getElementById('seccion-resultados')
const seccionEnvios = document.getElementById('seccion-envios')
const seccionDashboard = document.getElementById('seccion-dashboard')
// Clic en la pestaña 1 (Registrar)
btnRegistro.onclick = () => {
    btnRegistro.classList.add('activo')
    btnResultado.classList.remove('activo')
    btnEnvio.classList.remove('activo')
    seccionRegistrar.style.display = 'block'
    seccionDashboard.style.display = 'block'
    seccionResultados.style.display = 'none'
    seccionEnvios.style.display = 'none'
}
// Clic en la pestaña 2 (Resultados)
 btnResultado.onclick = () => {
    btnResultado.classList.add('activo')
    btnRegistro.classList.remove('activo')
    btnEnvio.classList.remove('activo')
    seccionResultados.style.display = 'block'
    seccionRegistrar.style.display = 'none'
    seccionEnvios.style.display = 'none'
    seccionDashboard.style.display = 'none'
}
// Clic en la pestaña 3 (Control de Envíos)
btnEnvio.onclick = () => {
    btnEnvio.classList.add('activo')
    btnRegistro.classList.remove('activo')
    btnResultado.classList.remove('activo')
    
    seccionEnvios.style.display = 'block'
    seccionRegistrar.style.display = 'none'
    seccionResultados.style.display = 'none'
    seccionDashboard.style.display = 'none'     
    renderizarEnviosPendientes()
}

// Captura de elementos del DOM
const formRegistro = document.getElementById('form-registro')
const inputNumero = document.getElementById('numero-muestra')
const inputFecha = document.getElementById('fecha-fundida')
const inputResistencia = document.getElementById('resistencia')
const inputElemento = document.getElementById('elemento')
const tablaMuestrasBody = document.getElementById('lista-muestras-tabla')
const tablaEnviosBody = document.getElementById('lista-envios-tabla')
const btnDespachar = document.getElementById('btn-despachar-muestras')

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
    localStorage.setItem('muestrasObra', JSON.stringify(muestras))
    renderizarMuestras()
    formRegistro.reset()
}
formRegistro.addEventListener('submit', procesarRegistroMuestra)

// Render de las muestras para la pestaña registro 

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

// Render de las muestras para la pestaña Envio
const renderizarEnviosPendientes = () => {
    tablaEnviosBody.innerHTML = ''         
    const pendientes = muestras.filter(muestra => muestra.estado === "registrado")  
    if (pendientes.length === 0) {
        tablaEnviosBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 20px; color: #777; font-style: italic;">
                    🎉 No hay muestras pendientes por enviar. ¡Todo el laboratorio está al día!
                </td>
            </tr>`
        return
    }        
    pendientes.forEach((muestra) => {
        let textoAlertas = ''
        muestra.alertas.forEach((alerta) => {
            textoAlertas += `• ${alerta.edadEnsayo}días (${alerta.fechaPrensa}) <br>`
        })        
        const fila = document.createElement('tr')
        fila.innerHTML = `
            <td style="padding: 10px; text-align: center;">
                <input type="checkbox" class="check-envio-muestra" value="${muestra.id}" style="transform: scale(1.3); cursor: pointer;">
            </td>
            <td style="padding: 10px; font-weight: bold;">#${muestra.id}</td>
            <td style="padding: 10px;">${muestra.fechaFundida}</td>
            <td style="padding: 10px;">${muestra.elemento}</td>
            <td style="padding: 10px; font-size: 13px; color: #555;">${textoAlertas}</td>
        `
        tablaEnviosBody.appendChild(fila)
    })
}
// Función de envio de muestras 
const procesarDespachoMuestras = () => {    
    const checkboxesEnvio = document.querySelectorAll('.check-envio-muestra')
    let idsSeleccionados = []    
    for (const casilla of checkboxesEnvio) {
    if (casilla.checked) {
        idsSeleccionados.push(parseInt(casilla.value))
    }}
         
    if (idsSeleccionados.length === 0) {
        Swal.fire({
            title: '¡Despacho vacío!',
            text: 'Por favor, selecciona al menos una muestra para enviar al laboratorio.',
            icon: 'info',
            confirmButtonText: 'Entendido',
            confirmButtonColor: '#3085d6'
        })
        return
    }    
    let resumenHtml = '<div style="text-align: left; background: #f8f9fa; padding: 12px; border-radius: 5px; font-size: 14px; max-height: 300px; overflow-y: auto;">'
    
    muestras.forEach(muestra => {        
        if (idsSeleccionados.includes(muestra.id)) {           
          muestra.estado = "enviado"                       
            let edadesTexto = ""
            muestra.alertas.forEach((a, index) => {
            if (index === 0) {        
            edadesTexto += `${a.edadEnsayo} días`
         } else {       
            edadesTexto += `, ${a.edadEnsayo} días`}
        })        
           
            resumenHtml += `📦 <b>Muestra #${muestra.id}</b><br>
                            📍 Elemento: ${muestra.elemento}<br>
                            📅 Fundida: ${muestra.fechaFundida}<br>
                            ⏳ Ensayos: ${edadesTexto}<br><hr style="border-top: 1px dashed #ccc; margin: 8px 0;">`
        }
    })
    
    resumenHtml += '</div>'
    
    // 3. Guardamos la base de datos actualizada en el LocalStorage para no perder los cambios
    localStorage.setItem('muestrasObra', JSON.stringify(muestras))
    
    // 4. Mostramos el SweetAlert2 con el reporte detallado que diseñaste
    Swal.fire({
        title: '🚀 ¡Envío de Muestras Confirmado!',
        html: `Se han despachado con éxito las siguientes muestras al laboratorio:<br><br>${resumenHtml}`,
        icon: 'success',
        confirmButtonText: 'Excelente',
        confirmButtonColor: '#28a745'
    })
    
    // 5. ¡Doble golpe visual!: Refrescamos ambas tablas para actualizar la pantalla
    renderizarMuestras()          // El Dashboard principal pasará a mostrar el estado "ENVIADO" en azul
    renderizarEnviosPendientes()  // Las muestras que enviaste desaparecerán de esta lista de despachos
}

// 🔏 Conectamos el botón verde de tu HTML con la función lógica
btnDespachar.addEventListener('click', procesarDespachoMuestras)