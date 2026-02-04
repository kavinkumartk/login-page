function validateForm() {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;

    if (username == "") {
        alert("Username should not be empty");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    if (password != confirm) {
        alert("Passwords do not match");
        return false;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Enter a valid email address");
        return false;
    }

    if (mobile.length != 10 || isNaN(mobile)) {
        alert("Mobile number must contain exactly 10 digits");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}
