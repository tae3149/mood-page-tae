// 1. Buscar el elemento del texto de mood
const moodText = document.getElementById("mood-text");

// 2. Buscar los botones
const happyBtn = document.getElementById("happy-btn");
const calmBtn = document.getElementById("calm-btn");
const focusBtn = document.getElementById("focus-btn");

// 3. Asignar acciones cuando se hace click en cada botón
happyBtn.addEventListener("click", function () {
  moodText.innerText = "Hoy me siento FELIZ y con energía para seguir aprendiendo 💪✨";
  moodText.style.backgroundColor = "#ffe6f4"; // fondo rosita
});

calmBtn.addEventListener("click", function () {
  moodText.innerText = "Hoy me siento tranquila, avanzando a mi propio ritmo 🌿";
  moodText.style.backgroundColor = "#ddf4f0"; // verde agua
});

focusBtn.addEventListener("click", function () {
  moodText.innerText = "Hoy me siento enfocada, lista para aprobar este curso 🎯";
  moodText.style.backgroundColor = "#fff2cc"; // amarillo pastel
});
