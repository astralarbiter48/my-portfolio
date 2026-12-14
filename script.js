function time()
{
  const rn=new Date();
document.getElementById("system-clock").textContent=rn.toLocaleTimeString();
}
time();
setInterval(time,1000);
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
