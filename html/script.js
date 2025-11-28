let btn = document.getElementById("btn-head");
buttons = document.getElementsByTagName("button")[0];
color = false;
function changeColor() {
 if (color) {
        btn.innerHTML = "Dark Mode";
    } else {
        btn.innerHTML = " Light Mode";
    }
};
    
function toggleDarkMode() {
   
  document.getElementsByTagName("body")[0].classList.toggle("dark-mode");

  color = !color;
  changeColor();
}

 btn.addEventListener("click", toggleDarkMode);
