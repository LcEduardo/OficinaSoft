const leadForm = document.querySelector(".lead-form");

if (leadForm) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const button = leadForm.querySelector("button");

    if (!button) {
      return;
    }

    const originalText = button.textContent;
    button.textContent = "Recebido! Entraremos em contato.";
    button.disabled = true;

    window.setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      leadForm.reset();
    }, 2600);
  });
}
