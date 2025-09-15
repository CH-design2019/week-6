// script.js

// --- Part 1: Event Handling for Buttons ---
// -----------------------------------------

// Toggle background color between white and lightblue
const colorBtn = document.getElementById("colorBtn");
colorBtn.addEventListener("click", () => {
  if (document.body.style.backgroundColor === "lightblue") {
    document.body.style.backgroundColor = "white";
  } else {
    document.body.style.backgroundColor = "lightblue";
  }
});

// Button click counter feature
const countBtn = document.getElementById("countBtn");
let clickCount = 0;
countBtn.addEventListener("click", () => {
  clickCount++;
  countBtn.textContent = `Click Me! (${clickCount})`;
});

// --- Part 2: Custom Interactive Features ---
// -------------------------------------------

// Text toggle show/hide feature
const toggleTextBtn = document.getElementById("toggleTextBtn");
const toggleText = document.getElementById("toggleText");

toggleTextBtn.addEventListener("click", () => {
  if (toggleText.style.display === "none" || toggleText.style.display === "") {
    toggleText.style.display = "block";
  } else {
    toggleText.style.display = "none";
  }
});

// --- Part 3: Custom Form Validation ---
// -------------------------------------

const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const formSuccess = document.getElementById("formSuccess");

// Simple email regex for validation
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Clear all error messages
function clearErrors() {
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  formSuccess.textContent = "";
}

// Validate form inputs; returns true if valid, else false
function validateForm() {
  clearErrors();
  let valid = true;

  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required.";
    valid = false;
  }

  if (emailInput.value.trim() === "") {
    emailError.textContent = "Email is required.";
    valid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    valid = false;
  }

  if (messageInput.value.trim() === "") {
    messageError.textContent = "Message cannot be empty.";
    valid = false;
  }

  return valid;
}

// Form submit event handler
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent default form submission

  if (validateForm()) {
    formSuccess.textContent = "Form submitted successfully! Thank you.";
    form.reset(); // Clear form inputs
  } else {
    formSuccess.textContent = ""; // Clear success message on validation failure
  }
});
