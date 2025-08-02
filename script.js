document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const codigo = document.getElementById("codigoCliente").value.trim();
  const pin = document.getElementById("pinCliente").value.trim(); // Si tienes PIN

  // Hacemos la petición al backend
  fetch("http://localhost:3000/api/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      codigo: codigo,
      pin: pin // Si el login requiere PIN
    })
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      // Guardamos los datos del cliente en localStorage
      localStorage.setItem("clienteCodigo", data.cliente.codigo);
      localStorage.setItem("clienteNombre", data.cliente.nombre);
      // Si quieres puedes guardar todo el objeto cliente:
      localStorage.setItem("clienteDatos", JSON.stringify(data.cliente));
      // También los documentos
      localStorage.setItem("clienteDocumentos", JSON.stringify(data.documentos));
      // Redirigir al panel o dashboard
      window.location.href = "dashboard.html";
    } else {
      alert("Código o PIN incorrectos.");
    }
  })
  .catch(error => {
    alert("Error de conexión con el servidor.");
    console.error(error);
  });
});
