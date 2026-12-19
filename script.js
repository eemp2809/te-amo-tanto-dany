const chapters = [...document.querySelectorAll(".chapter")];
const dots = [...document.querySelectorAll(".dot")];
const counter = document.getElementById("chapterCounter");
const progressFill = document.getElementById("progressFill");
const homeButton = document.getElementById("homeButton");
let current = 0;

function showChapter(index) {
  const next = Math.max(0, Math.min(chapters.length - 1, index));
  chapters[current].classList.remove("active");
  current = next;
  chapters[current].classList.add("active");

  dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
  progressFill.style.width = `${((current + 1) / chapters.length) * 100}%`;
  homeButton.hidden = current === 0;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-next]").forEach(btn => {
  btn.addEventListener("click", () => showChapter(current + 1));
});

document.querySelectorAll("[data-prev]").forEach(btn => {
  btn.addEventListener("click", () => showChapter(current - 1));
});

document.querySelectorAll("[data-go]").forEach(btn => {
  btn.addEventListener("click", () => showChapter(Number(btn.dataset.go)));
});

// Modal de fotografías
const modal = document.getElementById("photoModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalCopy = document.getElementById("modalCopy");

document.querySelectorAll(".memory-card").forEach(card => {
  card.addEventListener("click", () => {
    modalImg.src = card.dataset.photo;
    modalImg.alt = card.dataset.title;
    modalTitle.textContent = card.dataset.title;
    modalCopy.textContent = card.dataset.copy;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("closePhoto").addEventListener("click", closeModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal.classList.contains("show")) {
    closeModal();
    return;
  }
  if (modal.classList.contains("show")) return;
  if (e.key === "ArrowRight" && current < chapters.length - 1) showChapter(current + 1);
  if (e.key === "ArrowLeft" && current > 0) showChapter(current - 1);
});

// Tres regalos sorpresa interactivos
document.querySelectorAll(".gift-box").forEach(box => {
  box.addEventListener("click", () => {
    const id = box.dataset.gift;
    const msg = document.getElementById(`giftMsg${id}`);
    const isOpen = box.classList.toggle("opened");
    box.setAttribute("aria-expanded", String(isOpen));
    msg.hidden = !isOpen;
  });
});

// Carta final y despedida navideña (textos exactos)
const finalLetterText = `Te amo tanto que escribirlo nunca me bastaría para describir todo lo que siento por ti. Es algo tan lindo que no quiero que nunca se acabe, algo tan majestuoso, como un sueño hecho realidad.

No me importa si ya te he dicho muchas cosas lindas, porque nunca me bastarán para decirte lo mucho que tu niño te ama y te adora. Cada momento a tu lado me ha hecho darme cuenta de que contigo todo puede parecer verdadero. Y aunque el tiempo pase volando, yo quiero volar a tu lado.

Quiero permanecer a tu lado y jamás irme. Déjame quedarme un poquito más a tu lado.

Te amo, Dany. Eres todo mi mundo.`;

const farewellCopy = `Espero que esta Navidad esté llena de momentos bonitos para ti. Ojalá pueda seguir compartiendo muchas más navidades a tu lado, creando recuerdos y llenándonos de amor. Esta es una pequeña parte de todo lo que siento por ti.

Feliz Navidad, mi niña hermosa. Te ama siempre, tu niño. ❤️`;

const envelope = document.getElementById("letterEnvelope");
const openLetterBtn = document.getElementById("openLetter");
const letterPaper = document.getElementById("letterPaper");
const letterTextEl = document.getElementById("letterText");
const letterFarewellEl = document.getElementById("letterFarewell");
const farewellTextEl = document.getElementById("farewellText");
const revealAllBtn = document.getElementById("revealAll");
const finalWishEl = document.getElementById("finalWish");

let typingTimer = null;
let letterOpened = false;

function finishLetterInstantly() {
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }
  letterTextEl.textContent = finalLetterText;
  farewellTextEl.textContent = farewellCopy;
  letterFarewellEl.hidden = false;
  revealAllBtn.hidden = true;
  finalWishEl.hidden = false;
}

function openFinalLetter() {
  envelope.classList.add("open");
  letterPaper.classList.add("visible");
  letterPaper.setAttribute("aria-hidden", "false");
  openLetterBtn.hidden = true;
  letterPaper.scrollIntoView({ behavior: "smooth", block: "start" });

  if (letterOpened) return;
  letterOpened = true;

  letterTextEl.textContent = "";
  revealAllBtn.hidden = false;
  let i = 0;

  if (typingTimer) clearInterval(typingTimer);
  typingTimer = setInterval(() => {
    letterTextEl.textContent += finalLetterText[i++];
    if (i >= finalLetterText.length) {
      finishLetterInstantly();
    }
  }, 16);
}

openLetterBtn.addEventListener("click", openFinalLetter);
envelope.addEventListener("click", openFinalLetter);
revealAllBtn.addEventListener("click", finishLetterInstantly);

// Reiniciar recorrido completo sin dejar temporizadores colgados
document.getElementById("restart").addEventListener("click", () => {
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }
  letterOpened = false;
  envelope.classList.remove("open");
  letterPaper.classList.remove("visible");
  letterPaper.setAttribute("aria-hidden", "true");
  openLetterBtn.hidden = false;
  letterTextEl.textContent = "";
  farewellTextEl.textContent = "";
  letterFarewellEl.hidden = true;
  revealAllBtn.hidden = true;
  finalWishEl.hidden = true;
  showChapter(0);
});
