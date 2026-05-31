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
    actualizarSelectMuestrasEnviadas()   
    actualizarSelectMuestrasEnviadas()
    renderizarHistorialPrensa() 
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

// Captura de elementos del DOM para la pestaña registro
const formRegistro = document.getElementById('form-registro')
const inputNumero = document.getElementById('numero-muestra')
const inputFecha = document.getElementById('fecha-fundida')
const inputResistencia = document.getElementById('resistencia')
const inputElemento = document.getElementById('elemento')
// Captura de elementos del DOM para la pestaña envio 
const tablaMuestrasBody = document.getElementById('lista-muestras-tabla')
const tablaEnviosBody = document.getElementById('lista-envios-tabla')
const btnDespachar = document.getElementById('btn-despachar-muestras')
// Captura de elementos del DOM para la pestaña Resultados
const formResultados = document.getElementById('form-resultados') 
const selectMuestras = document.getElementById('select-muestra-resultado') 
const inputResistenciaReal = document.getElementById('resistencia-real')
const selectEdadFallado = document.getElementById('select-edad-fallado')
const tablaResultadosBody = document.getElementById('lista-resultados-tabla')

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
function renderizarEnviosPendientes() {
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
    localStorage.setItem('muestrasObra', JSON.stringify(muestras))    
    
    Swal.fire({
        title: '¡Envío de Muestras Confirmado!',
        html: `Se han despachado con éxito las siguientes muestras al laboratorio:<br><br>${resumenHtml}`,
        icon: 'success',
        confirmButtonText: 'Excelente',
        confirmButtonColor: '#28a745'
    })       
    renderizarMuestras()          
    renderizarEnviosPendientes()  
}
btnDespachar.addEventListener('click', procesarDespachoMuestras)

//Función para llenar el menú desplegable solo con las muestras en laboratorio
function actualizarSelectMuestrasEnviadas() {    
    selectMuestras.innerHTML = '<option value="">-- Seleccione una muestra --</option>'   
    
    const enviadas = muestras.filter(muestra => muestra.estado === "enviado")  
    
    if (enviadas.length === 0) {
        const opcionVacia = document.createElement('option')
        opcionVacia.value = ""
        opcionVacia.textContent = "No hay muestras pendientes en laboratorio"
        opcionVacia.disabled = true
        selectMuestras.appendChild(opcionVacia)
        return
    }  
   
    enviadas.forEach(muestra => {
        const opcion = document.createElement('option')       
        opcion.value = muestra.id    
        opcion.textContent = `Muestra #${muestra.id} - ${muestra.elemento} (Meta: ${muestra.resistenciaDiseno} MPa)`       
        selectMuestras.appendChild(opcion)
    })
}

// Evento para detectar cuándo se selecciona una muestra y cargar sus edades programadas
selectMuestras.addEventListener('change', () => {
    const idMuestra = parseInt(selectMuestras.value)   
    
    if (!idMuestra) {
        selectEdadFallado.innerHTML = '<option value="">-- Seleccione primero una muestra --</option>'
        return
    }       
    const muestraSeleccionada = muestras.find(muestra => muestra.id === idMuestra)
    
    if (muestraSeleccionada) {        
        selectEdadFallado.innerHTML = '<option value="">-- Seleccione la edad a fallar --</option>'       
        muestraSeleccionada.alertas.forEach(alerta => {
            const opcion = document.createElement('option')
            opcion.value = alerta.edadEnsayo             
            opcion.textContent = `${alerta.edadEnsayo} Días (Programado: ${alerta.fechaPrensa})`            
            selectEdadFallado.appendChild(opcion)
        })
    }
})

// Función para evaluar resultados de las muestras 
const procesarResultadoPrensa = (evento) => {
    evento.preventDefault()     
    const idMuestra = parseInt(selectMuestras.value)
    const resistenciaReal = parseFloat(inputResistenciaReal.value)
    const edadElegida = parseInt(selectEdadFallado.value)    
    
    if (!idMuestra || isNaN(resistenciaReal) || !edadElegida) return    
    
    const muestraEncontrada = muestras.find(muestra => muestra.id === idMuestra)
    
    if (muestraEncontrada) {
        let porcentajeEsperado = 0       
       
        switch (edadElegida) {
            case 3:
                porcentajeEsperado = 0.40 
                break
            case 7:
                porcentajeEsperado = 0.70 
                break            
            case 28:
                porcentajeEsperado = 1.00 
                break
            default:
                porcentajeEsperado = 1.00 
        }       
         const metaEsperadaHoy = muestraEncontrada.resistenciaDiseno * porcentajeEsperado             
        
        if (!muestraEncontrada.ensayosRealizados) {
            muestraEncontrada.ensayosRealizados = []
        }
        muestraEncontrada.ensayosRealizados.push({
            edad: edadElegida,
            mpa: resistenciaReal,
            cumplioEdad: resistenciaReal >= metaEsperadaHoy
        })       
        // EVALUACIÓN DE ESTADOS Y ALERTAS
        
        if (resistenciaReal >= metaEsperadaHoy) {           
            if (edadElegida === 28) {
                muestraEncontrada.estado = "cumple"
            }
            
            Swal.fire({
                title: `✅ ¡Cumple a los ${edadElegida} días!`,
                text: `Alcanzó ${resistenciaReal} MPa. El mínimo esperado para esa edad era ${metaEsperadaHoy.toFixed(1)} MPa.`,
                icon: 'success',
                confirmButtonText: 'Excelente',
                confirmButtonColor: '#28a745'
            })
        } else {           
            muestraEncontrada.estado = "fallado"
                Swal.fire({
                title: `⚠️ ¡Alerta a los ${edadElegida} días!`,
                text: `La muestra #${idMuestra} falló con ${resistenciaReal} MPa. Se quedó abajo del mínimo esperado de ${metaEsperadaHoy.toFixed(1)} MPa.`,
                icon: 'error',
                confirmButtonText: 'Alertar a la Obra',
                confirmButtonColor: '#dc3545'
            })
        }                
        localStorage.setItem('muestrasObra', JSON.stringify(muestras))
        formResultados.reset()
        actualizarSelectMuestrasEnviadas() 
        renderizarMuestras()
        renderizarHistorialPrensa()    
    } 
} 
formResultados.addEventListener('submit', procesarResultadoPrensa)

// Función para renderizar el historial de ensayos en la pestaña de resultados
function renderizarHistorialPrensa() {
    tablaResultadosBody.innerHTML = ''   
    const muestrasConEnsayos = muestras.filter(muestra => muestra.ensayosRealizados && muestra.ensayosRealizados.length > 0)

    if (muestrasConEnsayos.length === 0) {
        tablaResultadosBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 20px; color: #777; font-style: italic;">
                    No se han registrado ensayos de prensa todavía.
                </td>
            </tr>`
        return
    }
    muestrasConEnsayos.forEach(muestra => {
        muestra.ensayosRealizados.forEach(ensayo => {
            const fila = document.createElement('tr')
            fila.style.borderBottom = '1px solid #dee2e6'            
            const badgeColor = ensayo.cumplioEdad ? '#d4edda' : '#f8d7da'
            const badgeTextoColor = ensayo.cumplioEdad ? '#155724' : '#721c24'
            const estadoTexto = ensayo.cumplioEdad ? 'CUMPLE' : 'NO CUMPLE'

            fila.innerHTML = `
                <td style="padding: 12px; font-weight: bold;">#${muestra.id}</td>
                <td style="padding: 12px;">${muestra.elemento}</td>
                <td style="padding: 12px;">${ensayo.edad} Días</td>
                <td style="padding: 12px; font-weight: bold;">${ensayo.mpa} MPa</td>
                <td style="padding: 12px;">
                    <span style="background-color: ${badgeColor}; color: ${badgeTextoColor}; padding: 4px 10px; border-radius: 3px; font-size: 12px; font-weight: bold;">
                        ${estadoTexto}
                    </span>
                </td>
            `
            tablaResultadosBody.appendChild(fila)
        })
    })
}
renderizarHistorialPrensa()