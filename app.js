const nameFailed = document .getElementById ("nameInputField");
const coursewordField = document .getElementById ("courseInputField");
const yearField = document .getElementById ("yearInputField");
const emailField = document .getElementById ("emailInputField");
const submitButton = document .getElementById ("submitButton");
const greetingParagraph=document .getElementById("greeting");
const clearButoon = document.getElementById ();

function greetUsers(){


greetingParagraph.textContent ="Hello "+ nameInputField.value +"!"

     + "Your Password is:" + passwordInputField.value + "!"

     +"Your Are" + ageInputField .value +" Years old!";

}

function clearTextFields(){
    

    nameField .vaule ="";
    courseField .vaule="";
    yearField .value="";
    greetingParagraph.textContent="Welcome,USERS!";

}
submitButton .addEventListener("click", greetUsers);
clearButoon.addEventListener("clearTextFields");

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const addButton = document.getElementById("addButton");
const subtractButton = document.getElementById("subtractButton");
const multiplyButton = document.getElementById("multiplyButton");
const divideButton = document.getElementById("divideButton");

const result = document.getElementById("result");

addButton.addEventListener("click", function () {
    let answer = Number(num1.value) + Number(num2.value);
    result.textContent = "Result: " + answer;
});


subtractButton.addEventListener("click", function () {
    let answer = Number(num1.value) - Number(num2.value);
    result.textContent = "Result: " + answer;
});


multiplyButton.addEventListener("click", function () {
    let answer = Number(num1.value) * Number(num2.value);
    result.textContent = "Result: " + answer;
});

divideButton.addEventListener("click", function () {
    let answer = Number(num1.value) / Number(num2.value);
    result.textContent = "Result: " + answer;
});