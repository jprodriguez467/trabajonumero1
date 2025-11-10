
function sumar(precio, cantidad) {
    return precio * cantidad;
}


let total = 0; 
let seguirComprando = true; 
const DESCUENTO = 0.10; 
const LIMITE_DESCUENTO = 5000; 

alert(" Bienvenido al Supermercado JS!");
alert("Vas a poder agregar productos y al final ver el total de tu compra.");


while (seguirComprando) {

    let producto = prompt("Ingrese el nombre del producto (o escriba 'SALIR' para finalizar):");


    if (producto === null || producto.toUpperCase() === "SALIR") {
        seguirComprando = false;
        break;
    }

 
    let precio = parseFloat(prompt(`Ingrese el precio de "${producto}":`));
    while (isNaN(precio) || precio <= 0) {
        precio = parseFloat(prompt("⚠️ Precio inválido. Ingrese un número mayor a 0:"));
    }

    let cantidad = parseInt(prompt(`Ingrese la cantidad de "${producto}":`));
    while (isNaN(cantidad) || cantidad <= 0) {
        cantidad = parseInt(prompt("⚠️ Cantidad inválida. Ingrese un número entero mayor a 0:"));
    }


    let subtotal = sumar(precio, cantidad);
    total += subtotal;

    console.log(`Producto: ${producto} | Precio: $${precio} | Cantidad: ${cantidad} | Subtotal: $${subtotal}`);
    alert(` Agregaste ${cantidad} x ${producto} | Subtotal: $${subtotal}`);
}


if (total > 0) {
    console.log("---------- RESUMEN DE COMPRA ----------");
    console.log(`Total sin descuento: $${total}`);


    if (total >= LIMITE_DESCUENTO) {
        let descuentoAplicado = total * DESCUENTO;
        let totalFinal = total - descuentoAplicado;
        console.log(`Descuento del 10%: -$${descuentoAplicado}`);
        console.log(`Total final con descuento: $${totalFinal}`);
        alert(`🎉 Total: $${totalFinal} (Se aplicó un 10% de descuento)`);
    } else {
        console.log(`Total final sin descuento: $${total}`);
        alert(`💰 Total de la compra: $${total}`);
    }

    alert("¡Gracias por tu compra! ");
} else {
    alert("No agregaste ningún producto. Vuelve pronto ");
}