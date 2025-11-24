const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

function showError(input, message) {
    const group = input.parentElement;
    const error = group.querySelector(".error");
    error.textContent = message;
    input.style.borderColor = "red";
}

function clearError(input) {
    const group = input.parentElement;
    const error = group.querySelector(".error");
    error.textContent = "";
    input.style.borderColor = "#bbb";
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let message = document.getElementById("message");

    let emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    let isValid = true;

    if (name.value.trim() === "") {
        showError(name, "Name is required");
        isValid = false;
    } else clearError(name);

    if (!emailPattern.test(email.value.trim())) {
        showError(email, "Enter a valid email");
        isValid = false;
    } else clearError(email);

    if (isNaN(phone.value.trim()) || phone.value.trim().length < 10) {
        showError(phone, "Enter a valid phone number");
        isValid = false;
    } else clearError(phone);

    if (message.value.trim().length < 1) {
        showError(message, "Message must be at least 10 characters");
        isValid = false;
    } else clearError(message);

    if (isValid) {
        successMessage.style.display = "block";
        successMessage.textContent = "Form submitted successfully!";
        form.reset();

        setTimeout(() => {
            successMessage.style.display = "none";
        }, 3000);
    }
});
