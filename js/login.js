const password = document.getElementById("password");
const button = document.getElementById("showPassword");
const form = document.getElementById("loginForm");

button.addEventListener("click", function() {
    if (password.type === "password") {
        password.type = "text";
        button.textContent = "Hide Password";
    } else {
        password.type = "password";
        button.textContent = "Show Password";
    }
});

form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Login form validated successfully!");
});