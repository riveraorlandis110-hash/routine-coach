let streak = localStorage.getItem('streak') || 0;

const tasks = {
  english: {
    title: "Inglés",
    steps: ["Repetición 10 min", "Lectura 5 min", "Frases 5 min"],
    duration: 20
  },
  trading: {
    title: "Trading",
    steps: ["Ver clase 10 min", "Demo 10 min", "Notas 5 min"],
    duration: 25
  },
  warehouse: {
    title: "Almacén",
    steps: ["Revisar procesos", "Anotar mejoras", "Organizar"],
    duration: 20
  }
};

function startSession(key) {
  const t = tasks[key];
  let html = `<h2>${t.title}</h2>`;
  html += `<p>Duración: ${t.duration} min</p>`;
  html += "<ul>";
  t.steps.forEach(s => html += `<li>${s}</li>`);
  html += "</ul>";
  html += `<button onclick="completeSession()">Marcar como completado</button>`;
  document.getElementById("session").innerHTML = html;
}

function completeSession() {
  streak++;
  localStorage.setItem('streak', streak);
  alert("¡Bien hecho! Racha actual: " + streak);
}
