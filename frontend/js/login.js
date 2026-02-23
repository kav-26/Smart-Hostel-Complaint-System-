const API_URL = "http://localhost:5000/api/auth/login";

function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
        .then(res => res.json())
        .then(data => {

            if (!data.success) {
                alert("Invalid Credentials");
                return;
            }

            // Save user info in localStorage
            localStorage.setItem("user", JSON.stringify(data.user));

            // Role based redirect
            if (data.user.role === "student") {
                window.location.href = "student-dashboard.html";
            }
            else if (data.user.role === "authority") {
                window.location.href = "authority-dashboard.html";
            }
            else if (data.user.role === "admin") {
                window.location.href = "admin-dashboard.html";
            }

        })
        .catch(err => {
            alert("Server error");
            console.log(err);
        });
}
