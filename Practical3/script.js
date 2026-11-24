
// Variables
var bankName = "Secure Bank Ltd.";
let balance = 10000;
const bankCode = "SBL101";

// Function to check loan eligibility
function checkLoan() {
    let income = Number(document.getElementById("income").value);
    let age = Number(document.getElementById("age").value);

    // Nested if statement
    if (income > 0 && age > 0) {
        if (income >= 25000 && age >= 21 && age <= 60) {
            document.getElementById("loanResult").innerHTML =
                "Congratulations! You are eligible for a loan.";
        } else {
            document.getElementById("loanResult").innerHTML =
                "Sorry! You are not eligible for a loan.";
        }
    } else {
        document.getElementById("loanResult").innerHTML =
            "Please enter valid details.";
    }
}

// Function to calculate EMI
function calculateEMI() {
    let amount = Number(document.getElementById("amount").value);
    let rate = Number(document.getElementById("rate").value);
    let years = Number(document.getElementById("years").value);

    if (amount <= 0 || rate < 0 || years <= 0) {
        document.getElementById("emiResult").innerHTML =
            "Please enter valid values.";
        return;
    }

    let monthlyRate = rate / 12 / 100;
    let months = years * 12;
    let emi;

    // Conditional statement
    if (monthlyRate == 0) {
        emi = amount / months;
    } else {
        emi = amount * monthlyRate *
        Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1);
    }

    document.getElementById("emiResult").innerHTML =
        "Monthly EMI: ₹" + emi.toFixed(2);
}

// Function to calculate simple interest
function calculateInterest() {
    let p = Number(document.getElementById("principal").value);
    let r = Number(document.getElementById("interestRate").value);
    let t = Number(document.getElementById("time").value);

    if (p > 0 && r >= 0 && t > 0) {
        let si = (p * r * t) / 100;
        let total = p + si;

        document.getElementById("interestResult").innerHTML =
            "Simple Interest: ₹" + si.toFixed(2) +
            "<br>Total Amount: ₹" + total.toFixed(2);
    } else {
        document.getElementById("interestResult").innerHTML =
            "Please enter valid values.";
    }
}

// Deposit Function
function deposit() {
    let amount = Number(document.getElementById("accountAmount").value);

    if (amount > 0) {
        balance += amount;

        document.getElementById("balance").innerHTML = balance;
        document.getElementById("accountResult").innerHTML =
            "Amount deposited successfully.";
    } else {
        document.getElementById("accountResult").innerHTML =
            "Enter a valid amount.";
    }
}

// Withdrawal Function
function withdraw() {
    let amount = Number(document.getElementById("accountAmount").value);

    if (amount > 0 && amount <= balance) {
        balance -= amount;

        document.getElementById("balance").innerHTML = balance;
        document.getElementById("accountResult").innerHTML =
            "Amount withdrawn successfully.";
    } else {
        document.getElementById("accountResult").innerHTML =
            "Insufficient balance or invalid amount.";
    }
}

// Switch statement example
function getAccountType(type) {
    switch (type) {
        case 1:
            return "Savings Account";
        case 2:
            return "Current Account";
        case 3:
            return "Fixed Deposit Account";
        default:
            return "Invalid Account Type";
    }
}

// Function to generate interest table
function showTable() {
    let principal = Number(document.getElementById("tableAmount").value);

    if (principal <= 0) {
        document.getElementById("tableResult").innerHTML =
            "Enter a valid principal amount.";
        return;
    }

    let output = "<table>";
    output += "<tr><th>Year</th><th>Interest (5%)</th><th>Total</th></tr>";

    // For loop
    for (let i = 1; i <= 5; i++) {
        let interest = (principal * 5 * i) / 100;
        let total = principal + interest;

        output += "<tr><td>" + i + "</td><td>₹" +
        interest.toFixed(2) + "</td><td>₹" +
        total.toFixed(2) + "</td></tr>";
    }

    output += "</table>";

    document.getElementById("tableResult").innerHTML = output;
}

// While loop example
let count = 1;

while (count <= 3) {
    console.log("Bank Summary " + count);
    count++;
}

// Do-while loop example
let number = 1;

do {
    console.log("Account Number " + number);
    number++;
} while (number <= 3);

// Function demonstrating var, let and const scope
function showScope() {
    var a = 10;
    let b = 20;
    const c = 30;

    console.log(a);
    console.log(b);
    console.log(c);
}

showScope();

console.log(bankName);
console.log(bankCode);
