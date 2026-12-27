const card = document.querySelector(".card");
const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const overlayText = document.querySelector("#overlay-text");
const overlayButton = document.querySelector("#overlay-button");

function setMode(isRegister) {
  card.classList.toggle("show-register", isRegister);
  // keyboard users must not reach the hidden form
  loginForm.inert = isRegister;
  registerForm.inert = !isRegister;
  overlayText.textContent = isRegister ? "Already have an account?" : "New here?";
  overlayButton.textContent = isRegister ? "Log in" : "Register";
}

for (const toggle of document.querySelectorAll("[data-toggle]")) {
  toggle.addEventListener("click", () => {
    setMode(!card.classList.contains("show-register"));
  });
}

for (const form of [loginForm, registerForm]) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector(".message").textContent = "Demo only: nothing was sent or saved.";
    form.reset();
  });
}

setMode(false);