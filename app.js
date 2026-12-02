// MARBLE RACE AI — interface inicial. Nenhum dado fictício é tratado como resultado real.
const refreshButton = document.querySelector("#refreshButton");
refreshButton?.addEventListener("click", () => {
  refreshButton.classList.add("spinning");
  window.setTimeout(() => refreshButton.classList.remove("spinning"), 450);
});
