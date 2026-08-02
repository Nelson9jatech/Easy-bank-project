//select the button element 
const toggleButton1 = document.getElementById("toggleButton");

//Add a click event listener to the button
toggleButton1.addEventListener("click", function() {
document.body.classList.toggle('darkmode')
//check the current background color
if(document.body.style.backgroundColor === "black") {
//switch to light mode
document.body.style.backgroundColor = "white";
document.body.style.color = "black";

}else{
//switch to dark mode
document.body.style.backgroundColor = "black";
document.body.style.color = "white"
}
})