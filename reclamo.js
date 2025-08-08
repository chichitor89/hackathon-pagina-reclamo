// script.js
document.getElementById("reclamoForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const tipo = document.getElementById("tipo").value;
  const Ciudad = document.getElementById("Ciudad").value;
  const mensaje = document.getElementById("mensaje").value.trim();

  if (!nombre || !email || !tipo ||Ciudad || !mensaje) {
    alert("Por favor, complete todos los campos.");
    return;
  }

  // Simulación de envío
  document.getElementById("respuesta").textContent =
    "¡Gracias! Su reclamo ha sido enviado correctamente.";
  document.getElementById("reclamoForm").reset();
});
