const precios = {
    libro1: 15,
    libro2: 20,
    libro3: 35
}

let saldo = 100;

function agregar() {
    let libroElegido = document.getElementById("libro").value;
    let cantidad = parseInt(document.getElementById("cantidad").value);
    let aceptado = document.getElementById("terminos").checked;

   
    if (!aceptado) {
        alert("Debes aceptar los términos antes de comprar.");
        return;
    }

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("La cantidad debe ser un número positivo.");
        return;
    }

    let precioLibro = precios[libroElegido];
    let totalCompra = precioLibro * cantidad;

    
    if (totalCompra > saldo) {
        alert("No tienes suficiente saldo para esta compra.");
        return;
    }
  
    saldo -= totalCompra;
    document.getElementById("saldo").innerText = saldo;

    
    let nombreLibro = "";
    if (libroElegido === "libro1") nombreLibro = "Comunidad del Anillo";
    if (libroElegido === "libro2") nombreLibro = "Las Dos Torres";
    if (libroElegido === "libro3") nombreLibro = "El Retorno del Rey";

    
    let lista = document.getElementById("lista");
    let item = document.createElement("li");
    item.innerText = nombreLibro + " - Cantidad: " + cantidad;
    lista.appendChild(item);
}
