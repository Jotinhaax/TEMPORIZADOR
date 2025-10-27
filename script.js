const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const alarme = document.getElementById('alarme');
let minutosInput = document.getElementById('minutos');
let segundosInput = document.getElementById('segundos');

let totalSegundos = 0;
let intervalo = null;
let pausado = false;

// 🕒 Função para mudar o fundo conforme o horário
function mudarFundo() {
  const hora = new Date().getHours();
  let imagem = "";

  if (hora >= 5 && hora < 12) {
    // 🌅 Manhã
    imagem = "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1920&q=80";
  } else if (hora >= 12 && hora < 18) {
    // 🌇 Tarde
    imagem = "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1920&q=80";
  } else {
    // 🌃 Noite
    imagem = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80";
  }

  document.body.style.backgroundImage = `
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
    url('${imagem}')
  `;
}

// Atualiza o fundo ao carregar e a cada hora
mudarFundo();
setInterval(mudarFundo, 3600000);

// ---------------- TEMPORIZADOR ----------------
function atualizarDisplay() {
  let minutos = Math.floor(totalSegundos / 60);
  let segundos = totalSegundos % 60;
  display.textContent = 
    String(minutos).padStart(2, '0') + ':' + String(segundos).padStart(2, '0');
}

function iniciar() {
  if (!intervalo) {
    if (!pausado) {
      let min = parseInt(minutosInput.value) || 0;
      let seg = parseInt(segundosInput.value) || 0;
      totalSegundos = min * 60 + seg;
    }
    if (totalSegundos <= 0) return alert('Defina um tempo válido!');
    intervalo = setInterval(() => {
      if (totalSegundos > 0) {
        totalSegundos--;
        atualizarDisplay();
      } else {
        clearInterval(intervalo);
        intervalo = null;
        alarme.play();
        alert("⏰ Tempo encerrado!");
      }
    }, 1000);
  }
}

function pausar() {
  pausado = true;
  clearInterval(intervalo);
  intervalo = null;
}

function resetar() {
  clearInterval(intervalo);
  intervalo = null;
  pausado = false;
  totalSegundos = 0;
  minutosInput.value = '';
  segundosInput.value = '';
  display.textContent = "00:00";
}

startBtn.addEventListener('click', iniciar);
pauseBtn.addEventListener('click', pausar);
resetBtn.addEventListener('click', resetar);
