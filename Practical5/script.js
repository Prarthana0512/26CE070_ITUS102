
// Get the form
let form = document.getElementById("registrationForm");

// Form submission event
form.addEventListener("submit", function(event) {

    // Prevent form submission
    event.preventDefault();

    // Get user values
    let name = document.getElementById("name").value.trim();
    let dob = document.getElementById("dob").value;
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let address = document.getElementById("address").value.trim();
    let blood = document.getElementById("blood").value;
    let department = document.getElementById("department").value;
    let appointment = document.getElementById("appointment").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let file = document.getElementById("file").value;

    let valid = true;

    // Clear previous error messages
    let errors = document.querySelectorAll("span");

    for (let i = 0; i < errors.length; i++) {
        errors[i].innerHTML = "";
    }

    document.getElementById("result").innerHTML = "";

    // 1. Name Validation
    let namePattern = /^[A-Za-z ]+$/;

    if (name == "") {
        document.getElementById("nameError").innerHTML =
        "Name is required.";
        valid = false;
    }
    else if (!namePattern.test(name)) {
        document.getElementById("nameError").innerHTML =
        "Name should contain only letters.";
        valid = false;
    }

    // 2. Date of Birth Validation
    if (dob == "") {
        document.getElementById("dobError").innerHTML =
        "Date of birth is required.";
        valid = false;
    }
    else if (new Date(dob) >= new Date()) {
        document.getElementById("dobError").innerHTML =
        "Enter a valid date of birth.";
        valid = false;
    }

    // 3. Gender Validation
    let gender = document.querySelector('input[name="gender"]:checked');

    if (gender == null) {
        document.getElementById("genderError").innerHTML =
        "Please select gender.";
        valid = false;
    }

    // 4. Email Validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email == "") {
        document.getElementById("emailError").innerHTML =
        "Email is required.";
        valid = false;
    }
    else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML =
        "Enter a valid email address.";
        valid = false;
    }

    // 5. Mobile Number Validation
    let mobilePattern = /^[6-9][0-9]{9}$/;

    if (mobile == "") {
        document.getElementById("mobileError").innerHTML =
        "Mobile number is required.";
        valid = false;
    }
    else if (!mobilePattern.test(mobile)) {
        document.getElementById("mobileError").innerHTML =
        "Enter a valid 10 digit mobile number.";
        valid = false;
    }

    // 6. Address Validation
    if (address == "") {
        document.getElementById("addressError").innerHTML =
        "Address is required.";
        valid = false;
    }

    // 7. Blood Group Validation
    if (blood == "") {
        document.getElementById("bloodError").innerHTML =
        "Please select blood group.";
        valid = false;
    }

    // 8. Department Validation
    if (department == "") {
        document.getElementById("departmentError").innerHTML =
        "Please select department.";
        valid = false;
    }

    // 9. Appointment Date Validation
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    if (appointment == "") {
        document.getElementById("appointmentError").innerHTML =
        "Appointment date is required.";
        valid = false;
    }
    else if (new Date(appointment) < today) {
        document.getElementById("appointmentError").innerHTML =
        "Appointment date cannot be in the past.";
        valid = false;
    }

    // 10. Password Validation
    let passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$%&*!]).{8,}$/;

    if (password == "") {
        document.getElementById("passwordError").innerHTML =
        "Password is required.";
        valid = false;
    }
    else if (!passwordPattern.test(password)) {
        document.getElementById("passwordError").innerHTML =
        "Password must have 8 characters, uppercase, lowercase, number and special character.";
        valid = false;
    }

    // 11. Confirm Password Validation
    if (confirmPassword == "") {
        document.getElementById("confirmError").innerHTML =
        "Please confirm your password.";
        valid = false;
    }
    else if (password != confirmPassword) {
        document.getElementById("confirmError").innerHTML =
        "Passwords do not match.";
        valid = false;
    }

    // 12. File Validation
    if (file != "") {
        if (!file.toLowerCase().endsWith(".pdf")) {
            document.getElementById("fileError").innerHTML =
            "Only PDF files are allowed.";
            valid = false;
        }
    }

    // 13. Terms and Conditions
    let terms = document.getElementById("terms").checked;

    if (terms == false) {
        document.getElementById("termsError").innerHTML =
        "Please accept the terms and conditions.";
        valid = false;
    }

    // Final Result
    if (valid == true) {
        document.getElementById("result").innerHTML =
        "Registration Successful! Welcome to CityCare Hospital.";

        alert("Patient Registered Successfully!");
    }

});
