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
document.getElementById("introduction-open").addEventListener("click", function (){
  openWindow(document.getElementById("introduction-window"));
});
document.getElementById("hobbies-open").addEventListener("click", function (){
  openWindow(document.getElementById("hobbies-window"));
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
