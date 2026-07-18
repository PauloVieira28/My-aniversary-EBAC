// ==========================================================================
// IMPORTS
// ==========================================================================
import AOS from 'aos';
import 'aos/dist/aos.css';

// ==========================================================================
// AOS - Animate on Scroll
// ==========================================================================
AOS.init({
  duration: 800,
  once: true,
  offset: 80,
});

// ==========================================================================
// MENU MOBILE
// ==========================================================================
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  // Fecha o menu ao clicar em algum link
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ==========================================================================
// CONTAGEM REGRESSIVA PARA O EVENTO
// Aniversário: nascido em 19/04/1991, festa às 19h
// ==========================================================================

// Elementos do DOM
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownEndedEl = document.getElementById('countdownEnded');

// Data alvo do evento (próximo aniversário: 19/04/2027, 19h)
const eventDate = new Date('2027-04-19T19:00:00');
const eventTime = eventDate.getTime();

// Guarda a referência do intervalo para poder pará-lo depois
let countdownInterval = null;

function pad(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventTime - now;

  // Quando a contagem chega a zero, para o intervalo
  if (distance <= 0) {
    clearInterval(countdownInterval);

    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';

    if (countdownEndedEl) {
      countdownEndedEl.hidden = false;
    }
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

// Executa uma vez imediatamente para não esperar 1s pela primeira atualização
updateCountdown();

// Atualiza a cada segundo
countdownInterval = setInterval(updateCountdown, 1000);

// ==========================================================================
// BOTÃO DE COMPRA DO INGRESSO
// ==========================================================================
const btnComprar = document.getElementById('btnComprar');

if (btnComprar) {
  btnComprar.addEventListener('click', (event) => {
    event.preventDefault();
    alert('Ingresso reservado! Em breve você receberá mais detalhes por e-mail. 🎉');
  });
}
