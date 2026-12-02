import "./navigation.js";

// Contact Form Validation

const form = document.getElementById("dhForm");
const successMsg = document.getElementById("formSuccess");
const errorMsg = document.getElementById("formError");

if (form && successMsg && errorMsg) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Hide previous messages
    successMsg.classList.add("d-none");
    errorMsg.classList.add("d-none");

    // Check form validity
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      errorMsg.classList.remove("d-none");

      return;
    }

    // Show success message
    form.classList.remove("was-validated");
    successMsg.classList.remove("d-none");

    // Reset form fields
    form.reset();
  });
}