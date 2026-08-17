document
    .getElementById("loginForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        const pin =
            document
                .getElementById("adminPin")
                .value
                .trim();

        const error =
            document.getElementById("loginError");

        if (!pin) {

            error.textContent =
                "Please enter admin PIN.";

            return;
        }

        if (adminLogin(pin)) {

            const redirect =
                sessionStorage.getItem("admin_redirect")
                || "index.html";

            sessionStorage.removeItem("admin_redirect");

            window.location.href = redirect;

        } else {

            error.textContent =
                "Invalid admin PIN.";

            document
                .getElementById("adminPin")
                .value = "";
        }

    });