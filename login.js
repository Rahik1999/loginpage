let usernam=document.getElementById("user");
let password=document.getElementById("pass");

function hello(){
    document.getElementById("form").style.backgroundColor="black";
    document.getElementById('text1').style.color="white"
    document.getElementById('txt1').style.color="white"
    document.getElementById('txt2').style.color="white"
    document.getElementById('txt3').style.color="white"
    document.getElementById('sup').style.color="white"
}
function leave(){
    document.getElementById('form').style.backgroundColor="white"
    document.getElementById('text1').style.color="black"
    document.getElementById('txt1').style.color="black"
    document.getElementById('txt2').style.color="black"
    document.getElementById('txt3').style.color="black"
    document.getElementById('sup').style.color="black"
}
function changebg(){
    document.body.style.backgroundColor="lightgreen";
}