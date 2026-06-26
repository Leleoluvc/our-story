const startDate = new Date("2026-04-27T00:00:00");

const loader = document.getElementById("loader");
const startButton = document.getElementById("startButton");
const music = document.getElementById("music");
const restart = document.getElementById("restart");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.pointerEvents = "none";
  }, 3200);

  setTimeout(() => {
    loader.style.display = "none";
  }, 4200);
});

startButton.addEventListener("click", () => {
  music.play().catch(() => {});
  document.querySelector("#intro").scrollIntoView({ behavior: "smooth" });
});

restart.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateCounter() {
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor(diff / (1000 * 60));
  const seconds = Math.floor(diff / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);

const text = `Carolina,

Hoje completamos 2 meses de relacionamento, mas parece que meu coração já te conhece há muito mais tempo.

Obrigado por cada sorriso, cada conversa, cada momento que desde que você chegou se tornou tão especial.

Você chegou do nada, e fez com que tudo ao nosso redor se tornasse mais belo e incrível.

Eu amo seu jeitinho, seu carinho, sua companhia e a paz que você me traz.

Que esses 2 meses sejam só o começo de uma história linda que ainda vamos viver juntos meu amor.

Eu tinhamuuuuuuu muito momo ❤️`;

let index = 0;
const typingText = document.getElementById("typingText");

function typeLetter() {
  if (index < text.length) {
    typingText.innerHTML += text.charAt(index) === "\n" ? "<br>" : text.charAt(index);
    index++;
    setTimeout(typeLetter, 35);
  }
}

const letterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && index === 0) {
      typeLetter();
    }
  });
});

letterObserver.observe(document.querySelector(".letter"));

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.innerHTML = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 18 + 14 + "px";
  heart.style.animationDuration = Math.random() * 5 + 6 + "s";
  heart.style.opacity = Math.random() * 0.6 + 0.3;

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 11000);
}

setInterval(createHeart, 450);

function createParticle() {
  const particle = document.createElement("span");
  particle.className = "particle";

  particle.style.left = Math.random() * 100 + "vw";
  particle.style.top = Math.random() * 100 + "vh";
  particle.style.animationDuration = Math.random() * 4 + 3 + "s";

  document.getElementById("particles").appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 7000);
}

setInterval(createParticle, 120);

const revealElements = document.querySelectorAll(".slide, .photo, .qualities div");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

revealElements.forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

document.querySelectorAll(".photo").forEach(photo => {
  photo.addEventListener("mousemove", e => {
    const rect = photo.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 18;
    const rotateX = ((y / rect.height) - 0.5) * -18;

    photo.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
  });

  photo.addEventListener("mouseleave", () => {
    photo.style.transform = "";
  });
});