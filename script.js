var highestZ = 1;
function time() {
  const rn=new Date();
  document.getElementById("system-clock").textContent=rn.toLocaleTimeString();
}
time();
setInterval(time, 1000);
function closeWindow(element){
  element.style.display="none";
}
const closeButtons = document.querySelectorAll(".close");
closeButtons.forEach(function (close) {
  close.addEventListener("click", function () {
    closeWindow(close.closest(".window"));
  });
});
function openWindow(element){
  element.style.display = "block";
  raise(element);
}
document.getElementById("about-open").addEventListener("click", function (){
  openWindow(document.getElementById("about-window"));
});
document.getElementById("map-open").addEventListener("click", function (){
  openWindow(document.getElementById("map-window"));
});
document.getElementById("notes-open").addEventListener("click", function () {
  openWindow(document.getElementById("notes-window"));
});
function drag(element,title){
  var initialMouseX = 0;
  var initialMouseY = 0;
  var currentMouseX = 0;
  var currentMouseY = 0;
  title.onmousedown = down;
  element.addEventListener("mousedown", function () {
    raise(element);
  });
  function down(mouseEvent){
    mouseEvent.preventDefault();
    initialMouseX = mouseEvent.clientX;
    initialMouseY = mouseEvent.clientY;
    document.onmousemove = move;
    document.onmouseup = up;
  }
  function move(mouseEvent){
    currentMouseX = initialMouseX - mouseEvent.clientX;
    currentMouseY = initialMouseY - mouseEvent.clientY;
    initialMouseX = mouseEvent.clientX;
    initialMouseY = mouseEvent.clientY;
    element.style.top = (element.offsetTop - currentMouseY) + "px";
    element.style.left = (element.offsetLeft - currentMouseX) + "px";
  }
  function up(){
    document.onmousemove = null;
    document.onmouseup = null;
  }
}
const windows = document.querySelectorAll(".window");
windows.forEach(function (element,){
  drag(element,element.querySelector(".title"));
  });
function raise(element) {
  highestZ++;
  element.style.zIndex = highestZ;
  document.querySelector("header").style.zIndex = highestZ + 1;
}
document.getElementById("notes-editor").value = localStorage.getItem("astralOS-notes");
document.getElementById("notes-editor").addEventListener("input", function () {
  localStorage.setItem("astralOS-notes", document.getElementById("notes-editor").value);
});