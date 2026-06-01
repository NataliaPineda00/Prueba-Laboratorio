// Array para almacenar productos
let productos = [];

// Función para agregar productos
function agregarProducto() {

    let nombreProducto = document.getElementById("producto").value;

    if(nombreProducto.trim() === ""){
        alert("Ingrese un producto");
        return;
    }

    // Agregar producto al array
    productos.push(nombreProducto);

    // Limpiar caja de texto
    document.getElementById("producto").value = "";

    // Actualizar información
    mostrarProductos();
}

// Mostrar productos
function mostrarProductos(){

    let lista = document.getElementById("listaProductos");

    lista.innerHTML = "";

    // Recorrer array
    for(let i = 0; i < productos.length; i++){

        let li = document.createElement("li");
        li.textContent = productos[i];
        lista.appendChild(li);
    }

    // Mostrar primer elemento
    document.getElementById("primerProducto").textContent = productos[0];

    // Mostrar último elemento
    document.getElementById("ultimoProducto").textContent = productos[productos.length - 1];

    // Mostrar cantidad de productos
    document.getElementById("totalProductos").textContent = productos.length;
}