function showMessage(){

alert("Welcome to My Portfolio Website!");

}

function validateForm(){

var name=document.getElementById("name").value;
var email=document.getElementById("email").value;
var number=document.getElementById("number").value;


if(name=="" || email=="" || number==""){

alert("Please fill all fields");
return false;

}

alert("Form Submitted Successfully!");
return true;

}