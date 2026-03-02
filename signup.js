function register() {

    const username = document.getElementById("newUsername").value;
    const password = document.getElementById("newPassword").value;
    const role = document.getElementById("roleSelect").value;
    const email = document.getElementById("emailInput").value;
    const phone = document.getElementById("phoneInput").value;

    if (!username || !password || !role || !email || !phone) {
        alert("Please fill all fields");
        return;
    }

    database.ref("users").once("value", snapshot => {

        const users = snapshot.val();

        for (let key in users) {
            if (users[key].username === username) {
                alert("Username already exists");
                return;
            }
        }

        database.ref("users").push({
            username: username,
            password: password,
            role: role,
            email: email,
            phone: phone,
            verified: false
        });

        alert("Registration successful! Wait for admin verification.");

        window.location.href = "login.html";
    });
}
