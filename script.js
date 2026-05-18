// alert("JavaScript Connected")

(function characters() {
    let password = document.getElementById("password");
    let message = document.getElementById("message");
    let span = document.getElementById("strength");  


  if  (!password || !message || !span) return;
   message.style.display = 'none';

   password.addEventListener('input', () => {
    if (password.value.length > 0) 
        message.style.display = 'block';
     else message.style.display = 'none';
    

    if (password.value.length < 4) {
        span.innerHTML = 'Weak';
        span.style.color = 'red';
    } else if(password.value.length < 8){
        span.innerHTML = 'Medium';
        span.style.color = 'orange';
    } else {
        span.innerHTML = 'Strong';
        span.style.color = 'green';
    }
   });
})();  

     
    
       

function validationForm() {

    let fname = document.getElementById("fname").value;
    let sname = document.getElementById("sname").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let gender = document.querySelector('input[name= "Gender"]:checked');
    let terms = document.getElementById("terms").checked;
    let fnameError = document.getElementById("fnameError");
    let snameError = document.getElementById("snameError");
    let emailError = document.getElementById("emailError");
    let phoneError = document.getElementById("phoneError");
    let passwordError = document.getElementById("passwordError");
    let confirmPasswordError = document.getElementById("confirmPasswordError");
    let genderError = document.getElementById("genderError");
    let termsError = document.getElementById("termsError");

    fnameError.innerHTML = "";
    snameError.innerHTML = "";
    emailError.innerHTML = "";
    phoneError.innerHTML = "";
    passwordError.innerHTML = "";
    confirmPasswordError.innerHTML = "";
    genderError.innerHTML = "";
    termsError.innerHTML = "";


    if (fname.length <= 5){
        fnameError.innerHTML = "Firstname must be more than five characters";
        return false;
    }

    if (sname.length <= 7){
        snameError.innerHTML = "Surame must be more than seven characters";
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        emailError.innerHTML = "Enter a valid email";
        return false;

    }
    if (phone.length < 11) {
        phoneError.innerHTML = "phone must be eleven characters long";
        return false;

    }
    if (password.length < 8) {
        passwordError.innerHTML = "Password must be at least 8 characters long";
        return false;

    }
    if (confirmPassword !== password) {
        confirmPasswordError.innerHTML = "Passwords do not match.";
        return false;
    }
    if(!gender){
        genderError.innerHTML = "Please select a gender";
        return false;

    }
    if (!terms){
        termsError.innerHTML = "you must agree to the terms and condition.";
        return false;
    }

    alert("form submitted succesfully!");
}

