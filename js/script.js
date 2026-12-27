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

function getError(field) {
  const value = field.value;

  if (field.id === "name") {
    return value.trim().length < 2 ? "Enter your name (at least 2 characters)." : "";
  }
  if (field.type === "email") {
    return /^\S+@\S+\.\S+$/.test(value.trim()) ? "" : "Enter a valid email address.";
  }
  if (!value) return "Enter your password.";
  // strength rules apply to new passwords only, not to login
  if (field.id === "password" && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(value)) {
    return "Use 8+ characters with a letter and a number.";
  }
  return "";
}

for (const form of [loginForm, registerForm]) {
  form.noValidate = true; // our messages replace the browser pop-ups
  const message = form.querySelector(".message");

  // read the list once, while every field is still in its original type
  const fields = [...form.querySelectorAll("input")];

  for (const field of fields) {
    const error = document.createElement("small");
    error.className = "error";
    error.id = `${field.id}-error`;
    field.setAttribute("aria-describedby", error.id);
    field.after(error);

    function check() {
      const text = getError(field);
      error.textContent = text;
      field.setAttribute("aria-invalid", String(Boolean(text)));
      return !text;
    }

    field.addEventListener("input", () => {
      message.textContent = "";
      if (field.getAttribute("aria-invalid") === "true") check();
    });
    field.addEventListener("validate", check);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    for (const field of fields) field.dispatchEvent(new Event("validate"));

    const firstBad = fields.find((f) => f.getAttribute("aria-invalid") === "true");
    if (firstBad) {
      message.textContent = "";
      firstBad.focus();
      return;
    }

    form.reset();
    message.textContent = "Demo only: nothing was sent or saved.";
  });

  form.addEventListener("reset", () => {
    for (const field of fields) {
      field.removeAttribute("aria-invalid");
      document.querySelector(`#${field.id}-error`).textContent = "";
    }
  });
}

setMode(false);