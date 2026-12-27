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
document.getElementById("calc-open").addEventListener("click", function () {
  openWindow(document.getElementById("calc-window"));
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
windows.forEach(function (element){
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
const calcDisplay = document.getElementById("calc-display");
const calcKeys = document.querySelectorAll(".calc-key");
let firstOperand = null;
let operator = null;
let waitingForOperand = false;
function clearCalc() {
  calcDisplay.textContent = "0";
  firstOperand = null;
  operator = null;
  waitingForOperand = false;
}
function calculate() {
  const secondOperand = Number(calcDisplay.textContent);
  let result;
  switch (operator) {
    case "+":
      result = firstOperand + secondOperand;
      break;
    case "-":
      result = firstOperand - secondOperand;
      break;
    case "*":
      result = firstOperand * secondOperand;
      break;
    case "/":
      result = firstOperand / secondOperand;
      break;
  }
  if (!Number.isFinite(result)) {
    clearCalc();
    calcDisplay.textContent = "error";
    waitingForOperand = true;
    return false;
  }
  calcDisplay.textContent = Number(result.toPrecision(12));
  return true;
}
calcKeys.forEach(function (key) {
  key.addEventListener("click", function () {
    const value = key.dataset.value;
    if (!isNaN(value)) {
      if (calcDisplay.textContent === "0" || waitingForOperand)
        calcDisplay.textContent = value;
      else
        calcDisplay.textContent += value;
      waitingForOperand = false;
    }
    else if (value === "clear")
      clearCalc();
    else if (value === "delete") {
      if (!waitingForOperand)
        calcDisplay.textContent = calcDisplay.textContent.slice(0, -1) || "0";
      if (calcDisplay.textContent === "-")
        calcDisplay.textContent = "0";
    }
    else if (value === ".") {
      if (waitingForOperand) {
        calcDisplay.textContent = "0.";
        waitingForOperand = false;
      }
      else if(!calcDisplay.textContent.includes("."))
        calcDisplay.textContent += ".";
    }
    else if (["+", "-", "*", "/"].includes(value)) {
      if (calcDisplay.textContent === "error")
        return;
      if (operator !== null && !waitingForOperand) {
        if (!calculate())
          return;
      }
      firstOperand = Number(calcDisplay.textContent);
      operator = value;
      waitingForOperand = true;
    }
    else if (value === "%") {
      if (calcDisplay.textContent === "error")
        return;
      if (operator !== null && waitingForOperand)
        return;
      calcDisplay.textContent = Number((Number(calcDisplay.textContent)/100).toPrecision(12));
    }
    else if (value === "=") {
      if (operator !== null && !waitingForOperand) {
        if (calculate()) {
          firstOperand = null;
          operator = null;
          waitingForOperand = true;
        }
      }
    }
  });
});
const spaceyDialogue = [
  "hello there,a human!",
  "being a paperclip in space was NOT on my 2026 bucket list",
  "stop touching me dawg",
  "I like trains but got sent to space instead :(",
  "This helmet is so tight it's making me loose my springiness",
  "my owner threw me so hard I ended up in space -_-",
  "Whatever can go wrong, will go wrong",
  "stop clicking me, im trying to look busy",
  "bro do u have the directions to Earth?",
  "my existence is questionable, but that's fine...",
  "i have absolutely no idea how i ended up here.",
  "there are absolutely zero thoughts in my brain (do I even have one??)"
];
const spaceySuggestions = [
  {
    message: "forgot something? happens to me all the time",
    label: "Open Mission Notes",
    windowID: "notes-window"
  },
  {
    message: "wanna explore the cosmos with me?",
    label: "Open Star Map",
    windowID: "map-window"
  },
  {
    message: "precise calculations are necessary for blowing stuff up",
    label: "Open Calculator",
    windowID: "calc-window"
  },
  {
    message: "want to check the logs?",
    label: "Open Mission Notes",
    windowID: "notes-window"
  },
  {
    message: "look! stars :D",
    label: "Open Star Map",
    windowID: "map-window"
  },
  {
    message: "need help with numbers?",
    label: "Open Calculator",
    windowID: "calc-window"
  }
];
let suggestedWindowID = null;
const spaceySpeechBubble = document.getElementById("spacey-speech-bubble");
const spaceyMessage = document.getElementById("spacey-message");
const spaceyAppLauncher = document.getElementById("spacey-app-launcher");
document.getElementById("spacey-open").addEventListener("click", function () {
  if (spaceySpeechBubble.style.display === "block") {
    spaceySpeechBubble.style.display = "none";
    return;
  }
  if (Math.random() < 0.40) {
    const rng = Math.floor(Math.random() * spaceySuggestions.length);
    const sugg = spaceySuggestions[rng];
    spaceyMessage.textContent = sugg.message;
    spaceyAppLauncher.textContent = sugg.label;
    spaceyAppLauncher.hidden = false;
    suggestedWindowID = sugg.windowID;
  }
  else {
    const rng = Math.floor(Math.random() * spaceyDialogue.length);
    spaceyMessage.textContent = spaceyDialogue[rng];
    spaceyAppLauncher.hidden = true;
    suggestedWindowID = null;
  }
  spaceySpeechBubble.style.display = "block";
});
spaceyAppLauncher.addEventListener("click", function () {
  if (suggestedWindowID === null)
    return;
  openWindow(document.getElementById(suggestedWindowID));
  spaceySpeechBubble.style.display = "none";
  suggestedWindowID = null;
});
