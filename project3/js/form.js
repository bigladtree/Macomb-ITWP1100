/* email validation */ 

let emailInput = document.getElementById("email");

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
function EmailChange() {
    let email = emailInput.value;
}

emailInput.addEventListener('change', EmailChange);