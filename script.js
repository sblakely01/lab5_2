const form = document.getElementById("registrationForm");
const usernameInput = document.getElementById('username');
const usernameError = document.getElementById('usernameError');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');
const passwordInput = document.getElementById('password');
const passwordError = document.getElementById('passwordError');
const confirmPasswordInput = document.getElementById('confirmPassword');
const confirmPasswordError = document.getElementById('confirmPasswordError');


// Check if username is in localstorage and load it into input if so
document.addEventListener('DOMContentLoaded', () => {
    const username = localStorage.getItem('username');
    if (username) {
        usernameInput.value = username;
    }
})

// username field validation, check for missing, length
usernameInput.addEventListener('blur', (e) => {
    console.log(usernameInput.validity);
    if (usernameInput.validity.typeMismatch) {
        usernameInput.setCustomValidity('Please enter a valid username!')
    } else if (usernameInput.validity.valueMissing) {
        usernameInput.setCustomValidity('You must enter a username to proceed.')
    } else if (usernameInput.validity.tooShort) {
        usernameInput.setCustomValidity('Username must be at least 8 characters long.');
    } else {
        usernameInput.setCustomValidity('');
    }
    usernameError.textContent = usernameInput.validationMessage;
})

// email field validation, check for type and missing
emailInput.addEventListener('blur', (e) => {
if (emailInput.validity.typeMismatch) {
    emailInput.setCustomValidity('Please enter an email address in the correct format like jon@example.com.');
} else if (emailInput.validity.valueMissing) {
    emailInput.setCustomValidity('An email address is required to proceed.')
} else {
    emailInput.setCustomValidity('');
}
emailError.textContent = emailInput.validationMessage;
})

// password field validation, check for missing, pattern match, length
passwordInput.addEventListener('input', (e) => {
    if (passwordInput.validity.patternMismatch) {
        passwordInput.setCustomValidity('Password must contain at least one number, one lowercase letter, and one uppercase letter.')
    } else if (passwordInput.validity.valueMissing) {
        passwordInput.setCustomValidity('A password is required to proceed.')
    } else if (passwordInput.validity.tooShort) {
        passwordInput.setCustomValidity('Password must be at least 8 characters long.')
    } else {
       passwordInput.setCustomValidity('');
    }
    passwordError.textContent = passwordInput.validationMessage;
})

// confirm password field validation, check for missing, match to password
confirmPasswordInput.addEventListener('blur', (e) => {
    console.log(confirmPasswordInput.validity);
    if (confirmPasswordInput.validity.valueMissing) {
        confirmPasswordInput.setCustomValidity('You must enter a value into the confirm password field!')
    } else if (confirmPasswordInput.value !== passwordInput.value) {
        confirmPasswordInput.setCustomValidity('Your confirm password does not match your password!');
    } else {
        confirmPasswordInput.setCustomValidity('');
    }
    confirmPasswordError.textContent = confirmPasswordInput.validationMessage;
})

// form submit event listener that does final validation check, adds username to storage, clears form
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (usernameInput.validity.valid && emailInput.validity.valid && passwordInput.validity.valid && confirmPasswordInput.validity.valid) {
        alert('Form successfully submitted!');
        localStorage.setItem('username', usernameInput.value);
        form.reset()
    } else {
        if (!usernameInput.validity.valid) {
            usernameInput.focus();
            alert('Please make sure your username follows the requirements!');
        } else if (!emailInput.validity.valid) {
            emailInput.focus();
            alert('Please make sure your email follows the requirements!');
        } else if (!passwordInput.validity.valid) {
            passwordInput.focus();
            alert('Please make sure your password follows the requirements!');
        } else {
            confirmPasswordInput.focus();
            alert('Please make sure your confirm password follows the requirements!');
        }
    }

})