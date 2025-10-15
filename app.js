/* =================================================================
   ARCHIVO CENTRAL DE ACCIONES (app.js)
   ================================================================= */

function pedirPorWhatsApp() {
  // --- IMPORTANTE: Este es tu número de WhatsApp ---
  const tuNumeroDeTelefono = "573212438805";

  // Obtenemos la información del producto de la página
  const nombreProducto = document.getElementById('product-name').innerText;
  const tallaSeleccionada = document.querySelector('input[name="size"]:checked');

  // Verificamos que se haya seleccionado una talla
  if (!tallaSeleccionada) {
    alert("Por favor, selecciona una talla antes de hacer tu pedido.");
    return;
  }
  const talla = tallaSeleccionada.value;

  // Creamos el mensaje y el enlace final
  const mensaje = `Hola, estoy interesado en comprar el producto ${nombreProducto} en talla ${talla}.`;
  const enlaceWhatsApp = `https://wa.me/${tuNumeroDeTelefono}?text=${encodeURIComponent(mensaje)}`;
  
  // Abrimos WhatsApp en una nueva pestaña
  window.open(enlaceWhatsApp, '_blank');
}
/**
 * Cambia la cantidad del producto en la página de detalle.
 * @param {number} amount - El valor a sumar o restar (1 o -1).
 */
function changeQuantity(amount) {
  const quantityInput = document.getElementById('quantity-input');
  let currentValue = parseInt(quantityInput.value);
  
  // Calcula el nuevo valor
  let newValue = currentValue + amount;

  // Asegúrate de que la cantidad nunca sea menor que 1
  if (newValue < 1) {
    newValue = 1;
  }

  // Actualiza el valor en el campo de texto
  quantityInput.value = newValue;
}