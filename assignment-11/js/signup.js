var nameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
var passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;


var SignupForm = document.getElementById("SignUpForm");
var UserName = document.getElementById("UserName");
var UserEmail = document.getElementById("UserEmail");
var UserPassword = document.getElementById("UserPassword");


SignupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var nameBool = CheckInput(nameRegex, UserName);
    var emailBool = CheckInput(emailRegex, UserEmail);
    var passwordBool = CheckInput(passwordRegex, UserPassword);
     
    if(nameBool && emailBool && passwordBool){
      
        console.log("mousssss");
        
    }

});


UserName.addEventListener("input", function () {
    CheckInput(nameRegex, UserName);
});

UserEmail.addEventListener("input", function () {
    CheckInput(emailRegex, UserEmail);
});

UserPassword.addEventListener("input", function () {
    CheckInput(passwordRegex, UserPassword);
});


function CheckInput(regex, input) {
    if (regex.test(input.value)) {
        input.classList.add("is-valid");
        input.classList.remove("is-invalid");
        return true;
    } else {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    }
}
