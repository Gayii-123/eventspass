document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("loginForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value.trim();
        let errorMsg = document.getElementById("errorMsg");

        // Clear previous error
        errorMsg.textContent = "";

        if (username === "" && password === "") {
            errorMsg.textContent = "Please enter username and password!";
            return;
        }

        if (username === "") {
            errorMsg.textContent = "Username is required!";
            return;
        }

        if (password === "") {
            errorMsg.textContent = "Password is required!";
            return;
        }

        // success → go to dashboard
        window.location.href = "dashboard.html";
    });

});