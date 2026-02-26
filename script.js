function registerUser() {
    let email = document.getElementById("email").value;
    let username = document.getElementById("username").value;

    if (email === "" || username === "") {
        alert("Please fill all details");
        return;
    }

    // Move to next page
    window.location.href = "ppt.html";
}
