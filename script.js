
// COOKIE FUNCTION
function getCookie(name) {
    let cookies = document.cookie.split("; ");
    for (let cookie of cookies) {
        let [key, value] = cookie.split("=");
        if (key === name) {
            return value;
        }
    }
    return null;
}

function setCookie(name, value) {
    document.cookie = name + "=" + value + "; path=/";
}

// PAGE LOAD

window.addEventListener("DOMContentLoaded", function () {


    let loginBtn = document.getElementById("loginBtn");
    if (loginBtn) {
        loginBtn.addEventListener("click", function () {
            let username = document.getElementById("username").value;
            if (username.trim() === "") {
                alert("Please enter username");
                return;
            }
            setCookie("username", username);
            window.location.href = "register.html";
        });
    }


    // REGISTER PAGE - CHECK COOKIE
    if (document.body.classList.contains("protected")) {
        let username = getCookie("username");
        if (!username) {
            window.location.href = "login.html";
            return;
        }
        // Show welcome message
        document.getElementById("welcome").innerText = "Welcome, " + username;
    }


    let form = document.getElementById("registerForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let fullName = document.getElementById("fullName").value;
            let email = document.getElementById("email").value;
            let phone = document.getElementById("phone").value;

            let newUser = { fullName, email, phone };

            let users = JSON.parse(localStorage.getItem("users")) || [];
            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));

            displayUsers();
            form.reset();
        });
    }

    // Load table automatically
    if (document.getElementById("tableContainer")) {
        displayUsers();
    }
});

// ===============================
// DISPLAY USERS TABLE
// ===============================
function displayUsers() {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.length === 0) {
        document.getElementById("tableContainer").innerHTML = "";
        return;
    }

    let table = `
        <table class="w-full border border-gray-300 text-sm">
            <tr class="bg-gray-200">
                <th class="border p-2">Full Name</th>
                <th class="border p-2">Email</th>
                <th class="border p-2">Phone</th>
            </tr>
    `;

    users.forEach(user => {
        table += `
            <tr>
                <td class="border p-2">${user.fullName}</td>
                <td class="border p-2">${user.email}</td>
                <td class="border p-2">${user.phone}</td>
            </tr>
        `;
    });

    table += "</table>";
    document.getElementById("tableContainer").innerHTML = table;
}