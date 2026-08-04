const correctUsername = "Marian Andrea Rivera Carlos";
const correctPassword = "March 2008";

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (username === correctUsername && password === correctPassword) {
        window.location.href = "brooklyn.html";
    } else {
        error.textContent = "Incorrect Password or Fullname love^^ Try again.";
    }

});

const showPassword = document.getElementById("showPassword");
const password = document.getElementById("password");

showPassword.addEventListener("change", function () {

    if (this.checked) {
        password.type = "text";
    } else {
        password.type = "password";
    }

});