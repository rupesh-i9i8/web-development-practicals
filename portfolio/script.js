const welcomeButton = document.getElementById("welcome-button");
const welcomeMessage = document.getElementById("welcome-message");
welcomeButton.addEventListener("click", () => {
  welcomeMessage.hidden = !welcomeMessage.hidden;
  welcomeButton.textContent = welcomeMessage.hidden ? "Say hello +" : "Close message −";
  welcomeButton.setAttribute("aria-expanded", String(!welcomeMessage.hidden));
});

