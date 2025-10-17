const form = document.getElementById("cashForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Evita que el formulario recargue la página

  const product = document.getElementById("product").value;
  const price = parseFloat(document.getElementById("price").value);
  const quantity = parseInt(document.getElementById("quantity").value);

  if (price <= 0 || quantity <= 0) {
    result.textContent = "Por favor, ingresa valores válidos.";
    return;
  }

  const total = price * quantity;

  result.innerHTML = `
    <p><strong>Producto:</strong> ${product}</p>
    <p><strong>Total a pagar:</strong> $${total.toFixed(2)}</p>
    <p>✅ ¡Gracias por su compra!</p>
  `;

  // Opcional: limpiar el formulario
  form.reset();
});