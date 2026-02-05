
function login() {
    let user = document.getElementById("username").value;

    if (user === "") {
        alert("Enter username");
        return;
    }

    sessionStorage.setItem("username", user);
    showHome();
}

function showHome() {
    let user = sessionStorage.getItem("username");

    if (user) {
        document.getElementById("loginDiv").style.display = "none";
        document.getElementById("homeDiv").style.display = "block";
        document.getElementById("welcome").innerText =
            "Welcome " + user;
    }
}

function logout() {
    sessionStorage.removeItem("username");
    location.reload();
}

showHome();
