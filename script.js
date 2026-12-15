//INTRODUCTION

// Time-based greeting
function setGreeting() {
  const hour = new Date().getHours();
  let greeting;

  if (hour >= 5 && hour < 12) {
    greeting = "Good morning";
  } else if (hour >= 12 && hour < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  document.querySelector("#greeting").textContent = greeting;
}

setGreeting();

const letterText = `I wanted to make something small for you so here is a place filled with little reminders that you're special to me. (ayaw mo maniwala eh)

I know I can't always be there beside you, so I hope this makes you feel my presence even just a little bit hehe. I always admire your patience, your kindness, your laugh, smile, and all the little things that make you who you are.

You don't have to do anything to deserve care. I just want you to know that you're thought of, appreciated, and important to me.

I hope this brings a little smile to your day and something you can look back on when you feel lonely or distant from your babycakes. ♡`;

// 2) Interactive envelope: open it and jump to the letter.
const envelopeButton = document.querySelector("#envelope-button");
const envelopeHint = document.querySelector("#envelope-hint");

envelopeButton.addEventListener("click", () => {
  const isOpen = envelopeButton.classList.toggle("is-open");
  envelopeButton.setAttribute("aria-expanded", String(isOpen));
  envelopeHint.textContent = isOpen
    ? "your letter is waiting below ♡"
    : "tap the envelope to open";

  if (isOpen) {
    setTimeout(
      () =>
        document
          .querySelector("#letter")
          .scrollIntoView({ behavior: "smooth" }),
      450,
    );
    startTyping();
  }
});

// 3) Typewriter letter effect.
const typedLetter = document.querySelector("#typed-letter");
const typingCursor = document.querySelector("#typing-cursor");
const signature = document.querySelector("#signature");
let typingTimer = null;
let typingIndex = 0;

function startTyping() {
  clearInterval(typingTimer);
  typingIndex = 0;
  typedLetter.textContent = "";
  signature.hidden = true;
  typingCursor.hidden = false;

  typingTimer = setInterval(() => {
    typedLetter.textContent += letterText.charAt(typingIndex);
    typingIndex++;

    if (typingIndex >= letterText.length) {
      clearInterval(typingTimer);
      typingCursor.hidden = true;
      signature.hidden = false;
    }
  }, 28); // Smaller number = faster typing.
}

document.querySelector("#replay-letter").addEventListener("click", startTyping);

// 4) Hidden messages: each card reveals its own message.
const revealBox = document.querySelector("#message-reveal");
const messageText = document.querySelector("#message-text");

document.querySelectorAll(".message-card").forEach((card) => {
  card.addEventListener("click", () => {
    messageText.textContent = card.dataset.message;
    revealBox.classList.add("visible");
    revealBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

document.querySelector("#close-reveal").addEventListener("click", () => {
  revealBox.classList.remove("visible");
});

// 5) Floating celadon hearts. A new one appears every few seconds.
const heartContainer = document.querySelector("#floating-hearts");

function createFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 18}px`;
  heart.style.animationDuration = `${7 + Math.random() * 6}s`;
  heartContainer.appendChild(heart);

  heart.addEventListener("animationend", () => heart.remove());
}

setInterval(createFloatingHeart, 1500);

// 5.1) FLOATING FUCKING FRENCH FRIES
function createFloatingImage() {
  const img = document.createElement("img");
  img.className = "floating-image";
  img.src = "Images/fries.png";
  img.alt = "";
  img.style.left = `${Math.random() * 100}%`;
  img.style.width = `${24 + Math.random() * 26}px`;
  img.style.animationDuration = `${9 + Math.random() * 7}s`;
  heartContainer.appendChild(img);

  img.addEventListener("animationend", () => img.remove());
}

setInterval(createFloatingImage, 2000);
