document.addEventListener("DOMContentLoaded", () => {
  const alertPlaceholder = document.getElementById("alertPlaceholder");
  const btnAlerta = document.getElementById("btnAlerta");

  function showBootstrapAlert(message) {
    alertPlaceholder.innerHTML = `
      <div class="alert alert-warning alert-dismissible fade show mt-3" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
      </div>
    `;
  }

  btnAlerta.addEventListener("click", () => {
    showBootstrapAlert("Alerta, alguien presionó el botón");
  });
});
