document.addEventListener("DOMContentLoaded", () => {

  // ===== PASSWORD LOGIC =====
  const PASSWORD = "gollu_kutty"; // Change to your secret
  const lockScreen = document.getElementById("lock-screen");
  const mainScreen = document.getElementById("main-screen");
  const passwordInput = document.getElementById("password");
  const errorMsg = document.getElementById("error");

  function unlock() {
    const input = passwordInput.value;
    if(input === PASSWORD) {
      lockScreen.classList.remove("active");
      mainScreen.classList.add("active");
    } else {
      errorMsg.innerText = "Wrong password ❤️";
    }
  }

  window.unlock = unlock; // Make it accessible for onclick in HTML

  // ===== DAY MESSAGES =====
  const dayMessages = {
    1: `
My love,
Happy Valentine’s Day ❤️
I kept thinking about what I should write to you… and the truth is, nothing ever feels enough when it comes to you. But I don’t want to let this day pass without telling you how much you truly mean to me.
You didn’t just walk into my life. You slowly became a part of it — and then somehow, a part of my heart. Not in a loud or dramatic way. Not rushed. Just quietly, gently, steadily… until one day I realized I can’t imagine my days without you in them.
Somewhere between our random conversations, our laughter, the comfort we give each other, and even the quiet moments — you became my person.
What I feel for you isn’t just excitement or something temporary. It’s calm. It’s steady. It feels safe. It’s the kind of love that doesn’t need to prove itself loudly because it’s already strong.
On my stressful days, you’re my peace.
On normal days, you’re my warmth.
And on my happiest days, you’re the first person I want to tell everything to.
I love that we don’t need constant noise to feel close. Even when we’re busy… even when distance tries to test us… I still feel you with me. That quiet connection we have? It means more to me than I can explain.
You make me feel chosen.
You make me feel understood.
And loving you feels like the most natural thing I’ve ever done.
I can’t promise perfection. But I promise effort. I promise consistency. I promise that what I feel for you is real, intentional, and steady.
You’re not just someone I love.
You’re someone I value.
Someone I respect.
Someone I see a future with.
Happy Valentine’s Day, my heart.
I love you ♥️
And no matter where life takes us, my heart already knows where it belongs. If I had to choose again — in this life or any other — it would always be you. Because you’re not just part of my story…
You are the home my heart was always searching for.
`
  };

  // ===== MODAL LOGIC =====
  const modal = document.getElementById("modal");
  const modalText = document.getElementById("modal-text");

  function typeWriter(text, element, speed = 30, callback) {
    element.innerHTML = "";
    let i = 0;
    function write() {
      if(i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(write, speed);
      } else {
        if(callback) callback();
      }
    }
    write();
  }

  function closeModal() {
    modal.style.display = "none";
    modalText.innerHTML = "";
  }

  window.closeModal = closeModal; // For onclick in HTML

  // ===== DAY BUTTONS =====
  document.querySelectorAll(".day").forEach(day => {
    day.onclick = () => {
      const d = day.dataset.day;
      modal.style.display = "flex";

      typeWriter(dayMessages[d], modalText, 30, () => {
        if(d == 7) {
          const btn = document.createElement("button");
          btn.innerText = "Replay the week, Golu kutty ❤️";
          btn.className = "replay-btn";
          btn.onclick = () => location.reload();
          modalText.appendChild(btn);
        }
      });
    };
  });

  // ===== FLOATING HEARTS =====
  const floatContainer = document.getElementById("floating-elements");
  const symbols = ["❤️", "🌹", "✨"];

  function createFloat() {
    const el = document.createElement("div");
    el.classList.add("float");
    el.innerText = symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left = Math.random()*100 + "vw";
    el.style.animationDuration = 6 + Math.random()*5 + "s";
    el.style.fontSize = 16 + Math.random()*20 + "px";
    floatContainer.appendChild(el);
    setTimeout(() => el.remove(), 10000);
  }

  setInterval(createFloat, 800);

  // ===== MUSIC PLAY/PAUSE =====
  const music = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-btn");

  musicBtn.onclick = () => {
    if(music.paused) {
      music.play().catch(() => console.log("Tap required for audio"));
      musicBtn.innerText = "🔇 Pause Music";
    } else {
      music.pause();
      musicBtn.innerText = "🎵 Play Music";
    }
  };

});

