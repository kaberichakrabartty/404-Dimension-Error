// script.js

// ==========================
// MATRIX EFFECT
// ==========================

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
"アァカサタナハマヤャラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const matrix = letters.split("");

const fontSize = 16;
const columns = canvas.width / fontSize;

const drops = [];

for(let x = 0; x < columns; x++){
  drops[x] = 1;
}

function drawMatrix(){

  ctx.fillStyle = "rgba(0,0,0,0.05)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle = "#00ffee";
  ctx.font = fontSize + "px monospace";

  for(let i = 0; i < drops.length; i++){

    const text =
    matrix[Math.floor(Math.random()*matrix.length)];

    ctx.fillText(
      text,
      i * fontSize,
      drops[i] * fontSize
    );

    if(
      drops[i] * fontSize > canvas.height &&
      Math.random() > 0.975
    ){
      drops[i] = 0;
    }

    drops[i]++;
  }
}

setInterval(drawMatrix,35);

// ==========================
// RESIZE FIX
// ==========================

window.addEventListener("resize",()=>{

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

});

// ==========================
// SCREEN SHAKE ANIMATION
// ==========================

const style = document.createElement("style");

style.innerHTML = `

@keyframes shake{

0%{transform:translate(2px,2px);}
20%{transform:translate(-2px,2px);}
40%{transform:translate(2px,-2px);}
60%{transform:translate(-2px,-2px);}
80%{transform:translate(2px,2px);}
100%{transform:translate(0);}

}

`;

document.head.appendChild(style);

// ==========================
// BUTTON EFFECT
// ==========================

const button = document.getElementById("btn");

button.addEventListener("click",()=>{

  document.body.style.animation =
  "shake 0.5s";

  setTimeout(()=>{

    window.location.href = "/";

  },1000);

});

// ==========================
// AI VOICE SYSTEM
// ==========================

function playVoice(){

  // FLASH EFFECT

  document.body.style.filter =
  "brightness(2)";

  setTimeout(()=>{

    document.body.style.filter =
    "brightness(1)";

  },200);

  // CREATE SPEECH

  const speech =
  new SpeechSynthesisUtterance(

    "Warning. You are entering a forbidden dimension. Reality not found."

  );

  speech.volume = 1;

  speech.rate = 0.85;

  speech.pitch = 0.6;

  // LOAD VOICES

  let voices =
  window.speechSynthesis.getVoices();

  // TRY ROBOTIC VOICE

  const robotVoice =
  voices.find(voice =>

    voice.name.includes("Google UK English Female") ||

    voice.name.includes("Microsoft David") ||

    voice.name.includes("Google US English")

  );

  if(robotVoice){

    speech.voice = robotVoice;

  }

  // SPEAK

  window.speechSynthesis.speak(speech);

}

// ==========================
// PLAY ON FIRST USER CLICK
// ==========================

document.body.addEventListener("click",()=>{

  playVoice();

},{
  once:true
});

// ==========================
// TERMINAL TYPE EFFECT
// ==========================

const terminalTexts = [

  "> Initializing dimension recovery...",
  "> Scanning alternate universes...",
  "> ERROR DETECTED",
  "> Timeline corruption found",
  "> Reality collapse imminent",
  "> Attempting stabilization...",
  "> ACCESS DENIED"

];

const terminal =
document.querySelector(".terminal");

terminal.innerHTML = "";

let line = 0;

function typeTerminal(){

  if(line < terminalTexts.length){

    const p =
    document.createElement("p");

    p.textContent =
    terminalTexts[line];

    terminal.appendChild(p);

    line++;

    setTimeout(typeTerminal,700);

  }

}

typeTerminal();

// ==========================
// CURSOR GLOW EFFECT
// ==========================

const glow =
document.createElement("div");

glow.style.width = "20px";
glow.style.height = "20px";
glow.style.borderRadius = "50%";
glow.style.position = "fixed";
glow.style.pointerEvents = "none";
glow.style.background = "#00ffff";
glow.style.boxShadow =
"0 0 20px #00ffff";

glow.style.zIndex = "9999";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

  glow.style.left =
  e.clientX - 10 + "px";

  glow.style.top =
  e.clientY - 10 + "px";

});

// ==========================
// RANDOM GLITCH FLASHES
// ==========================

function randomGlitch(){

  const random =
  Math.random();

  if(random > 0.92){

    document.body.style.filter =
    "hue-rotate(90deg)";

    setTimeout(()=>{

      document.body.style.filter =
      "none";

    },120);

  }

}

setInterval(randomGlitch,2000);

// ==========================
// CONSOLE MESSAGE 😈
// ==========================

console.log(
"%cWARNING: DIMENSION BREACH DETECTED",
"color:red; font-size:20px; font-weight:bold;"
);

console.log(
"%cReality stability below 32%",
"color:cyan; font-size:14px;"
);