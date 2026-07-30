// --- CONFIGURACIÓN INICIAL ---
// 'tareas' es nuestro array principal donde viven los objetos de cada tarea.
let tareas = [];
// 'filtroActual' guarda el estado actual para saber qué mostrar (todas, pendientes, completadas).
let filtroActual = "todas"; 

// --- LÓGICA DE NEGOCIO ---

// Función para crear una tarea nueva desde el input.
function agregarTarea(texto) {
    // Verificamos que el usuario haya escrito algo real antes de procesar.
    if (texto !== "") { 
        // Creamos el objeto tarea con el texto recibido y 'completada' en false por defecto.
        const nuevaTarea = { texto: texto, completada: false }; 
        // Agregamos el nuevo objeto al array 'tareas'.
        tareas.push(nuevaTarea); 
        // Convertimos el array a string (JSON) para guardarlo en la memoria del navegador (localStorage).
        localStorage.setItem("tareas", JSON.stringify(tareas)); 
        // Refrescamos la interfaz para ver el nuevo elemento.
        renderizarTareas(); 
    }
}

// Función para eliminar un elemento usando su posición (índice) en el array.
function borrarTarea(index) {
    // 'splice' elimina 1 elemento empezando desde la posición 'index'.
    tareas.splice(index, 1); 
    // Actualizamos el localStorage para que el cambio persista si recargamos.
    localStorage.setItem("tareas", JSON.stringify(tareas)); 
    // Redibujamos la lista actualizada.
    renderizarTareas(); 
}

// --- RENDERIZADO (INTERFAZ) ---
// Función encargada de borrar el HTML actual y reconstruirlo según el array 'tareas'.
function renderizarTareas() {
    // Seleccionamos el elemento contenedor 'ul' en el HTML.
    const listaHtml = document.getElementById("lista-tareas"); 
    // Vaciamos el contenedor para evitar duplicar las tareas cada vez que refrescamos.
    listaHtml.innerHTML = ""; 

    // Variable temporal para decidir qué tareas mostrar basándonos en el filtro.
    let tareasAMostrar = tareas; 

    // Si el usuario eligió "pendientes", filtramos solo las que tienen 'completada: false'.
    if (filtroActual === "pendientes") {
        tareasAMostrar = tareas.filter(t => t.completada === false);
    } 
    // Si eligió "completadas", filtramos solo las que tienen 'completada: true'.
    else if (filtroActual === "completadas") {
        tareasAMostrar = tareas.filter(t => t.completada === true);
    }

    // Recorremos cada tarea en el array resultante para crear los elementos HTML.
    tareasAMostrar.forEach((tarea) => { 
        const li = document.createElement("li"); // Creamos el elemento contenedor de la fila.
        li.className = "tarea-item"; // Asignamos clase para los estilos CSS.

        const checkbox = document.createElement("input"); // Creamos el checkbox para alternar estado.
        checkbox.type = "checkbox"; // Definimos el tipo como checkbox.
        checkbox.checked = tarea.completada; // Marcamos o desmarcamos según el dato.
        
        // Función que se activa cada vez que el usuario hace clic en el checkbox.
        checkbox.onchange = () => {
            // Buscamos el índice original de esta tarea en el array principal.
            const indexOriginal = tareas.indexOf(tarea);
            // Actualizamos el objeto original con el nuevo estado del checkbox.
            tareas[indexOriginal].completada = checkbox.checked;
            // Guardamos el cambio en localStorage.
            localStorage.setItem("tareas", JSON.stringify(tareas));
            // Renderizamos de nuevo para aplicar cambios visuales (como tachado).
            renderizarTareas(); 
        };

        const span = document.createElement("span"); // Creamos el texto de la tarea.
        span.textContent = tarea.texto; // Ponemos el nombre de la tarea.
        
        // Estilo condicional: si está completada, tachamos el texto y bajamos la opacidad.
        if (tarea.completada) {
            span.style.textDecoration = "line-through";
            span.style.opacity = "0.5";
        }

        const botonBorrar = document.createElement("button"); // Botón para eliminar.
        botonBorrar.textContent = "X"; // Texto del botón.
        botonBorrar.classList.add("boton-borrar"); // Clase para darle estilo con CSS.
        // Función al hacer clic: identifica el índice original y llama a la función borrar.
        botonBorrar.onclick = () => {
            const indexOriginal = tareas.indexOf(tarea);
            borrarTarea(indexOriginal);
        };

        // Unimos todos los componentes dentro del 'li'.
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(botonBorrar);
        // Agregamos el 'li' completo a la lista principal en el HTML.
        listaHtml.appendChild(li); 
    });
    // Finalmente, actualizamos el número de tareas pendientes al final.
    actualizarContador();
}

// --- EVENTOS DE INTERFAZ ---

// Escuchamos el clic en el botón de agregar para tomar el valor del input.
document.getElementById("boton-agregar-tarea").addEventListener("click", () => {
    const input = document.getElementById("nueva-tarea"); // Capturamos el elemento input.
    agregarTarea(input.value); // Pasamos el texto escrito a nuestra lógica.
    input.value = ""; // Limpiamos el input después de agregar.
});

// Reseteamos el array, limpiamos el localStorage y el HTML.
function eliminarTodo() {
    tareas = []; 
    localStorage.removeItem("tareas"); 
    document.getElementById("lista-tareas").innerHTML = "";
    actualizarContador();
}

// Conexión del botón "eliminar todo" con la lógica.
document.getElementById("btn-eliminar-todo").addEventListener("click", () => {
    eliminarTodo();
});

// Función para mostrar cuántas tareas pendientes faltan.
function actualizarContador() {
    const cantidad = tareas.filter(t => t.completada === false).length; // Contamos las pendientes.
    const contadorElementos = document.getElementById("contador-tareas");
    // Verificamos si el elemento existe en el HTML antes de cambiar su texto.
    if (contadorElementos) {
        contadorElementos.textContent = "Tareas pendientes: " + cantidad;
    }
}

// Función que cambia el filtro global y fuerza un redibujado de la lista.
function cambiarFiltro(nuevoFiltro) {
    filtroActual = nuevoFiltro; // Actualizamos el estado.
    renderizarTareas(); // Llamamos al motor de pintado.
}



