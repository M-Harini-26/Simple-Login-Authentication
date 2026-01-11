function register() {
    let regUser = document.getElementById("regUser");
    let regPass = document.getElementById("regPass");

    if (regUser.value === "" || regPass.value === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem(regUser.value, regPass.value);
    alert("Registration successful!");

    // Clear input fields
    regUser.value = "";
    regPass.value = "";

    // Focus login
    document.getElementById("loginUser").focus();
}

function login() {
    let loginUser = document.getElementById("loginUser");
    let loginPass = document.getElementById("loginPass");

    let storedPass = localStorage.getItem(loginUser.value);

    if (storedPass === loginPass.value) {
        document.getElementById("authBox").style.display = "none";
        document.getElementById("securedBox").style.display = "block";
    } else {
        alert("Invalid username or password");
    }

    // Clear login inputs
    loginUser.value = "";
    loginPass.value = "";
}

function logout() {
    document.getElementById("securedBox").style.display = "none";
    document.getElementById("authBox").style.display = "block";
}
