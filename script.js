/* Add your own audio files to public/music/ and map sections below. */
const TRACKS = [
  "/public/music/varoon.mp3", // 0: Hero
  "",                       // 1: Personal welcome
  "",                       // 2: Wedding date
  "",                       // 3: Family invitation
  "",                       // 4: Event schedule
  "",                       // 5: Venue
  ""                        // 6: Closing
];

const audio = document.querySelector("#wedding-audio");
const button = document.querySelector(".music-toggle");
const label = document.querySelector(".music-label");
const opening = document.querySelector("#opening");
const openButton = document.querySelector(".open-invitation");
const sections = [...document.querySelectorAll("[data-track]")];
let playing = false;
let activeTrack = -1;

function currentSectionIndex() {
  const section = sections.find(el => {
    const rect = el.getBoundingClientRect();
    return rect.top < innerHeight * 0.58 && rect.bottom > innerHeight * 0.28;
  });
  return Number(section?.dataset.track || 0);
}

function setTrack(index) {
  const source = TRACKS[index];
  if (!source) return false;
  if (index !== activeTrack || audio.src !== new URL(source, document.baseURI).href) {
    activeTrack = index;
    audio.src = source;
    audio.load();
  }
  return true;
}

function setPlaying(value) {
  playing = value;
  button.classList.toggle("is-playing", value);
  button.setAttribute("aria-pressed", String(value));
  button.setAttribute("aria-label", value ? "Pause wedding music" : "Play wedding music");
  label.textContent = value ? "" : "";
}

async function playSection(index) {
  if (!setTrack(index)) {
    label.textContent = "Add a music file";
    return;
  }
  try {
    await audio.play();
    setPlaying(true);
  } catch {
    label.textContent = "Tap to play";
  }
}

function showerPetals(selector) {
  const field = document.querySelector(selector);
  const colors = ["#f2c991", "#f5dfc8", "#e9a6a0", "#fff2de"];
  for (let i = 0; i < 34; i++) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.textContent = "✿";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.color = colors[Math.floor(Math.random() * colors.length)];
    petal.style.setProperty("--fall-duration", `${3.6 + Math.random() * 3.4}s`);
    petal.style.setProperty("--fall-delay", `${Math.random() * 1.15}s`);
    petal.style.setProperty("--petal-drift", `${-90 + Math.random() * 180}px`);
    petal.style.setProperty("--petal-size", `${12 + Math.random() * 14}px`);
    field.appendChild(petal);
    petal.addEventListener("animationend", () => petal.remove(), { once: true });
  }
}

document.querySelector(".reveal-date-button").addEventListener("click", event => {
  const section = document.querySelector("#date-reveal");
  section.classList.add("date-revealed");
  event.currentTarget.setAttribute("aria-expanded", "true");
  event.currentTarget.textContent = "A date to remember ✿";
  showerPetals(".date-petal-field");
});

openButton.addEventListener("click", async () => {
  showerPetals(".petal-field");
  await playSection(0);
  opening.classList.add("is-opening");
  window.setTimeout(() => {
    opening.hidden = true;
    document.querySelector("#guest-welcome").scrollIntoView({ behavior: "smooth" });
  }, 480);
});

button.addEventListener("click", () => {
  if (playing) {
    audio.pause();
    setPlaying(false);
    return;
  }
  playSection(currentSectionIndex());
});
audio.addEventListener("ended", () => setPlaying(false));

const guestName = new URLSearchParams(location.search).get("to")?.trim();
if (guestName) {
  document.querySelector("#recipient-name").textContent = guestName.slice(0, 80);
} else {
  document.querySelector("#recipient-name").textContent = "Our dear family & friends";
  document.querySelector(".guest-dear").textContent = "WITH JOY, WE WELCOME";
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });
document.querySelectorAll(".section-pad, .guest-welcome, .date-reveal").forEach(section => revealObserver.observe(section));

const musicObserver = new IntersectionObserver(entries => {
  if (!playing) return;
  const visible = entries.filter(entry => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (visible) {
    const index = Number(visible.target.dataset.track);
    if (index !== activeTrack && TRACKS[index]) playSection(index);
  }
}, { threshold: [0.35, 0.55, 0.75] });
sections.forEach(section => musicObserver.observe(section));
