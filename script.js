const toggleBtn = document.getElementById("toggle-darkmode");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("darkmode");
});

const notes = document.getElementById("notes");
notes.value = localStorage.getItem("userNotes") || "";
notes.addEventListener("input", () => {
  localStorage.setItem("userNotes", notes.value);
});

const music = document.getElementById("bg-music");
document.addEventListener("click", () => {
  music.play().catch(() => {});
}, { once: true });
