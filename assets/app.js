
/* Mini-juego del corazón: cada click muestra un mensaje lindo flotando */
(function(){
  const heart = document.getElementById('heart');
  const area = document.getElementById('messageArea');
  const resetBtn = document.getElementById('resetBtn');

  if(!heart || !area) return;

  let index = 0;
  let used = [];

  function nextMessage(){
    if(!Array.isArray(window.HEART_MESSAGES) || window.HEART_MESSAGES.length === 0){
      return 'Agrega tus mensajes en assets/messages.js ❤️';
    }
    if (used.length === window.HEART_MESSAGES.length){
      used = [];
    }
    // simple non-repeating selection until all shown once
    let msg;
    do{
      index = Math.floor(Math.random() * window.HEART_MESSAGES.length);
      msg = window.HEART_MESSAGES[index];
    } while(used.includes(index) && used.length < window.HEART_MESSAGES.length);
    used.push(index);
    return msg;
  }

  heart.addEventListener('click', () => {
    heart.classList.remove('clicked');
    // trigger reflow to restart animation
    void heart.offsetWidth;
    heart.classList.add('clicked');

    const b = document.createElement('div');
    b.className = 'bubble';
    b.textContent = nextMessage();

    // random horizontal offset and delay for variety
    const offset = (Math.random() * 160) - 80; // -80 to +80
    const delay = (Math.random() * 0.4).toFixed(2); // 0 to 0.4s
    b.style.left = '50%';
    b.style.transform = `translateX(calc(-50% + ${offset}px))`;
    b.style.animationDelay = `${delay}s`;

    area.appendChild(b);
    // cleanup after animation ends
    setTimeout(() => b.remove(), 2800);
  });

  resetBtn?.addEventListener('click', () => {
    used = [];
    area.innerHTML = '';
  });
})();
