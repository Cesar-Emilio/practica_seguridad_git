//Se eliminó el comentario que indicaba valores de la versión del sistema

// Variables globales (accesibles desde toda la aplicación)
var registros = [];
var contador = 0;
// Se eliminó la API KEY, no posee uso en el sistema
// Se eliminó el string de conexión a la db, no posee uso en el sistema (ni hay db)

// Se eliminó la configuración del sistema

//Se eliminaron los console.log que exponen la configuración del sistema

// Función principal de inicialización
function inicializar() {
    //Se eliminaron console.logs
    
    // Event listener para el formulario
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
    console.log("Sistema listo. Esperando registros...");
}

// Función para guardar un registro
function guardarRegistro() {
    //Se eliminó un console.log (Genera ruido en la consola)
    
    //Validación del formulario
    if (!validarFormulario()) {
        return;
    }
    // Obtener valores del formulario (ya están validados)
    var nombre = document.getElementById('nombre').value.trim();
    var apellido1 = document.getElementById('apellido1').value.trim();
    var apellido2 = document.getElementById('apellido2').value.trim();
    var telefono = document.getElementById('telefono').value.trim();
    var curp = document.getElementById('curp').value.trim().toUpperCase();
    var email = document.getElementById('email').value.trim();
    
    //Se eliminaron console.logs que exponen los valores ingresados
    
    if (nombre == "") {
        //Se eliminó el console.log que expone casi toda la config del sistema
        return;
    }
    
    //Se eliminó la validación antigua del teléfono
    
    // Crear objeto de registro
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        //Se eliminó el guardar la API KEY en cada registro
        //Se eliminó el generar un token por cada registo -> No posee uso en el sistema y las eliminaciones se hacen mediante el id
    };
    
    //Se eliminaron los console.log que exponen valores
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
    //Eliminados console.logs que exponen información
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    //Eliminados console.logs que exponen información
    
    // Simulación de envío a servidor (hardcoded URL)
    enviarAServidor(nuevoRegistro);
}

//Se agrega una función para validar los valores del formulario 
function validarFormulario() {
    var nombre = document.getElementById('nombre').value.trim();
    var apellido1 = document.getElementById('apellido1').value.trim();
    var apellido2 = document.getElementById('apellido2').value.trim();
    var telefono = document.getElementById('telefono').value.trim();
    var curp = document.getElementById('curp').value.trim().toUpperCase();
    var email = document.getElementById('email').value.trim();

    // =========================
    // Expresiones regulares
    // =========================

    var regexNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(\s[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/;
    var regexApellido = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/;
    var regexTelefono = /^[0-9]{10}$/;
    var regexCurp = /^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9A-Z]{2}$/;
    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // =========================
    // Validación de inyección
    // =========================

    var campos = [
        { valor: nombre, nombre: "Nombre" },
        { valor: apellido1, nombre: "Primer apellido" },
        { valor: apellido2, nombre: "Segundo apellido" },
        { valor: curp, nombre: "CURP" },
        { valor: email, nombre: "Correo electrónico" }
    ];

    for (var i = 0; i < campos.length; i++) {
        if (contieneCodigoMalicioso(campos[i].valor)) {
            alert("Entrada inválida detectada en: " + campos[i].nombre);
            return false;
        }
    }

    // =========================
    // Validaciones funcionales
    // =========================

    if (!regexNombre.test(nombre)) {
        alert("Nombre inválido. Solo letras y espacios.");
        return false;
    }

    if (!regexApellido.test(apellido1)) {
        alert("Primer apellido inválido.");
        return false;
    }

    if (!regexApellido.test(apellido2)) {
        alert("Segundo apellido inválido.");
        return false;
    }

    if (!regexTelefono.test(telefono)) {
        alert("Teléfono inválido. Debe contener 10 dígitos.");
        return false;
    }

    if (!regexCurp.test(curp)) {
        alert("CURP inválida.");
        return false;
    }

    if (!regexEmail.test(email)) {
        alert("Correo electrónico inválido.");
        return false;
    }

    return true;
}

// Se agregó una función para validar posible código inyectado
function contieneCodigoMalicioso(valor) {
    // Detectar HTML / JS
    var regexHTML = /<[^>]*>/g;
    var regexJS = /(javascript:|onerror=|onload=|alert\(|eval\(|document\.|window\.)/i;

    // Detectar SQL Injection básica
    var regexSQL = /(\b(SELECT|INSERT|DELETE|UPDATE|DROP|UNION|OR|AND)\b|--|;|')/i;

    return (
        regexHTML.test(valor) ||
        regexJS.test(valor) ||
        regexSQL.test(valor)
    );
}


// Función para agregar fila a la tabla
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    var fila = document.createElement('tr');
    
    var celdas = [
        registro.nombreCompleto,
        registro.telefono,
        registro.curp,
        registro.email
    ];

    // Se cambió el render para hacer el contenido desde document y evitar inserciones
    celdas.forEach(function (texto) {
        var td = document.createElement('td');
        td.textContent = texto;
        fila.appendChild(td);
    });
    
    //Eliminados console.logs que exponen información
    
    // Insertar directamente en la tabla
    tabla.appendChild(fila);
    
    console.log("Fila agregada a la tabla");
}

// Función que simula envío a servidor
function enviarAServidor(datos) {
    console.log("=== SIMULANDO ENVÍO A SERVIDOR ===");
    
    //Eliminados valores hardcodeados;
    
    //Eliminados console.logs que exponen información

    setTimeout(function() {
        console.log("Respuesta del servidor: 200 OK");
        console.log("==================================");
    }, 1000);
}

//Eliminada la función que expone la salud del sistema

//Se eliminó el código comentado sobre los registros antiguos

// Variable global adicional
var ultimoRegistro = null;

// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    console.log("DOM cargado. Iniciando aplicación...");
    inicializar();
    
    //Eliminados console.logs que exponen información (Para debugging)
});

//Se descomentó la función para borrar un registró -> Es necesaria para eliminar 
function eliminarRegistro(id) {
    registros = registros.filter(r => r.id !== id);
    console.log("Registro eliminado:", id);
}

//Eliminados console.logs que exponen información