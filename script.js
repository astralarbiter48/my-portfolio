function time()
{
  const rn=new Date();
document.getElementById("system-clock").textContent=rn.toLocaleTimeString();
}
time();
setInterval(time, 1000);
function closeWindow()
{
  document.getElementById("introduction-window").style.display="none";
}
document.getElementById("close").addEventListener("click",closeWindow);
function openWindow()
{
  document.getElementById("introduction-window").style.display="block";
}
document.getElementById("introduction-open").addEventListener("click",openWindow);
function drag(element,title)
{
  var initialMouseX = 0;
  var initialMouseY = 0;
  var currentMouseX = 0;
  var currentMouseY = 0;
  title.onmousedown = down;
  function down(mouseEvent)
  {
    mouseEvent.preventDefault();
    initialMouseX = mouseEvent.clientX;
    initialMouseY = mouseEvent.clientY;
    document.onmousemove = move;
    document.onmouseup = up;
  }
  function move(mouseEvent)
  {
    currentMouseX = initialMouseX - mouseEvent.clientX;
    currentMouseY = initialMouseY - mouseEvent.clientY;
    initialMouseX = mouseEvent.clientX;
    initialMouseY = mouseEvent.clientY;
    element.style.top = (element.offsetTop - currentMouseY) + "px";
    element.style.left = (element.offsetLeft - currentMouseX) + "px";
  }
  function up()
  {
    document.onmousemove = null;
    document.onmouseup = null;
  }
}
drag(document.getElementById("introduction-window"),document.getElementById("introduction-title"));
