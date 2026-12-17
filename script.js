/**
 * College Event Registration Form - Client-Side Validation & UI Logic
 */

const form = document.getElementById("registrationForm");
const successSection = document.getElementById("successSection");
const registerAnotherBtn = document.getElementById("registerAnotherBtn");

// Form controls
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const yearSelect = document.getElementById("year");
const workshopFieldset = document.getElementById("workshopFieldset");
const workshopRadios = document.querySelectorAll('input[name="workshop"]');
const termsCheckbox = document.getElementById("terms");

// Error message elements
const fullNameError = document.getElementById("fullNameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const yearError = document.getElementById("yearError");
const workshopError = document.getElementById("workshopError");
const termsError = document.getElementById("termsError");

// Summary elements
const summaryName = document.getElementById("summaryName");
const summaryEmail = document.getElementById("summaryEmail");
const summaryPhone = document.getElementById("summaryPhone");
const summaryYear = document.getElementById("summaryYear");
const summaryWorkshop = document.getElementById("summaryWorkshop");

// Regular expressions
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;

/**
 * Displays an error message and marks the control as invalid for assistive tech.
 */
function showError(control, errorElement, message) {
  control.setAttribute("aria-invalid", "true");
  errorElement.textContent = `❌ ${message}`;
}

/**
 * Clears the error message and resets aria-invalid to false.
 */
function clearError(control, errorElement) {
  control.setAttribute("aria-invalid", "false");
  errorElement.textContent = "";
}

function validateFullName() {
  const value = fullNameInput.value.trim();
  if (value.length === 0) {
    showError(fullNameInput, fullNameError, "Please enter your full name.");
    return false;
  }
  if (value.length < 3) {
    showError(
      fullNameInput,
      fullNameError,
      "Full name must be at least 3 characters."
    );
    return false;
  }
  clearError(fullNameInput, fullNameError);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!EMAIL_REGEX.test(value)) {
    showError(emailInput, emailError, "Please enter a valid email address.");
    return false;
  }
  clearError(emailInput, emailError);
  return true;
}

function validatePhone() {
  const value = phoneInput.value.trim();
  if (!PHONE_REGEX.test(value)) {
    showError(
      phoneInput,
      phoneError,
      "Phone number must contain exactly 10 digits."
    );
    return false;
  }
  clearError(phoneInput, phoneError);
  return true;
}

function validateYear() {
  if (!yearSelect.value) {
    showError(yearSelect, yearError, "Please select your year of study.");
    return false;
  }
  clearError(yearSelect, yearError);
  return true;
}

function validateWorkshop() {
  const selected = document.querySelector('input[name="workshop"]:checked');
  if (!selected) {
    showError(workshopFieldset, workshopError, "Please select a workshop.");
    return false;
  }
  clearError(workshopFieldset, workshopError);
  return true;
}

function validateTerms() {
  if (!termsCheckbox.checked) {
    showError(
      termsCheckbox,
      termsError,
      "You must accept the terms and conditions."
    );
    return false;
  }
  clearError(termsCheckbox, termsError);
  return true;
}

// Real-time validation listeners
fullNameInput.addEventListener("input", () => {
  if (fullNameInput.getAttribute("aria-invalid") === "true") {
    validateFullName();
  }
});

emailInput.addEventListener("input", () => {
  if (emailInput.getAttribute("aria-invalid") === "true") {
    validateEmail();
  }
});

phoneInput.addEventListener("input", () => {
  // Reject alphabets and special characters immediately
  const digitsOnly = phoneInput.value.replace(/\D/g, "");
  if (phoneInput.value !== digitsOnly) {
    phoneInput.value = digitsOnly;
  }
  if (phoneInput.getAttribute("aria-invalid") === "true") {
    validatePhone();
  }
});

yearSelect.addEventListener("change", () => {
  if (yearSelect.getAttribute("aria-invalid") === "true") {
    validateYear();
  }
});

workshopRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (workshopFieldset.getAttribute("aria-invalid") === "true") {
      validateWorkshop();
    }
  });
});

termsCheckbox.addEventListener("change", () => {
  if (termsCheckbox.getAttribute("aria-invalid") === "true") {
    validateTerms();
  }
});

// Form submission handler
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Run all validators so every invalid field shows its error simultaneously
  const isNameValid = validateFullName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isYearValid = validateYear();
  const isWorkshopValid = validateWorkshop();
  const isTermsValid = validateTerms();

  const isFormValid =
    isNameValid &&
    isEmailValid &&
    isPhoneValid &&
    isYearValid &&
    isWorkshopValid &&
    isTermsValid;

  if (!isFormValid) {
    // Move focus to the first invalid control for keyboard/screen reader users
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) {
      if (firstInvalid === workshopFieldset) {
        workshopRadios[0].focus();
      } else {
        firstInvalid.focus();
      }
    }
    return;
  }

  // Populate confirmation summary
  const selectedWorkshop = document.querySelector(
    'input[name="workshop"]:checked'
  ).value;

  summaryName.textContent = fullNameInput.value.trim();
  summaryEmail.textContent = emailInput.value.trim();
  summaryPhone.textContent = phoneInput.value.trim();
  summaryYear.textContent = yearSelect.value;
  summaryWorkshop.textContent = selectedWorkshop;

  // Toggle views
  form.hidden = true;
  successSection.hidden = false;
  successSection.focus();
});

// Reset handler for registering another student
registerAnotherBtn.addEventListener("click", () => {
  form.reset();

  clearError(fullNameInput, fullNameError);
  clearError(emailInput, emailError);
  clearError(phoneInput, phoneError);
  clearError(yearSelect, yearError);
  clearError(workshopFieldset, workshopError);
  clearError(termsCheckbox, termsError);

  successSection.hidden = true;
  form.hidden = false;
  fullNameInput.focus();
});
