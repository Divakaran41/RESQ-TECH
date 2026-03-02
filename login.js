const $ = id => document.getElementById(id);
const button = document.querySelector('.login-button');
const error = $('error');

// Password toggle functionality
$('togglePassword').addEventListener('click', function() {
    const passwordInput = $('password');
    const icon = this.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
});

// Add loading state to login button
function setLoading(isLoading) {
    const button = document.querySelector('.login-button');
    const buttonText = button.querySelector('span');
    const buttonIcon = button.querySelector('i');
    
    if (isLoading) {
        buttonText.textContent = 'Signing In...';
        buttonIcon.className = 'fas fa-spinner fa-spin';
        button.disabled = true;
    } else {
        buttonText.textContent = 'Sign In';
        buttonIcon.className = 'fas fa-sign-in-alt';
        button.disabled = false;
    }
}

// Enhanced login function
function login() {
    const username = $('username').value.trim();
    const password = $('password').value.trim();

    // Clear previous error
    error.classList.remove('show');
    error.textContent = '';

    // Validation
    if (!username || !password) {
        showError("Please enter both username and password");
        return;
    }

    // Show loading state
    setLoading(true);

    database.ref("users").once("value", snapshot => {
        setLoading(false);
        
        const users = snapshot.val();
        let foundUser = null;

        for (let key in users) {
            if (users[key].username === username && users[key].password === password) {
                foundUser = users[key];
                break;
            }
        }

        if (!foundUser) {
            showError("Invalid username or password");
            return;
        }

        // Save session
        localStorage.setItem("loggedUser", JSON.stringify(foundUser));
        
        // Show success message briefly before redirect
        showSuccess("Login successful! Redirecting...");
        
        // Role-based redirect with delay
        setTimeout(() => {
            if (foundUser.role === "admin") {
                window.location.href = "dashboard.html";
            } else if (foundUser.role === "police") {
                window.location.href = "police-dashboard.html";
            } else if (foundUser.role === "hospital") {
                window.location.href = "hospital-dashboard.html";
            }
        }, 1000);
    }, error => {
        setLoading(false);
        showError("Connection error. Please try again.");
        console.error("Firebase error:", error);
    });
}

function showError(msg) {
    const errorBox = $('error');
    errorBox.textContent = msg;
    errorBox.classList.add('show');
    
    // Auto hide error after 5 seconds
    setTimeout(() => {
        errorBox.classList.remove('show');
    }, 5000);
}

function showSuccess(msg) {
    const errorBox = $('error');
    errorBox.style.background = 'linear-gradient(135deg, #d1fae5, #a7f3d0)';
    errorBox.style.borderLeftColor = '#10b981';
    errorBox.style.color = '#065f46';
    errorBox.textContent = msg;
    errorBox.classList.add('show');
}

// Add enter key support
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        login();
    }
});

// Focus on username input on page load
document.addEventListener('DOMContentLoaded', function() {
    $('username').focus();
});