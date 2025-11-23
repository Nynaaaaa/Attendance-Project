document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector("#presenceTable tbody");

  // Analyse des lignes existantes
  tableBody.querySelectorAll("tr").forEach(row => {
    const sessions = row.cells[2].textContent.match(/✓/g) || [];
    const participations = row.cells[3].textContent.match(/P/g) || [];

    const absences = 6 - sessions.length;
    const participationCount = participations.length;

    let message = "";
    if (absences < 3) {
      row.classList.add("green");
      message = "Bonne présence – Excellente participation";
    } else if (absences <= 4) {
      row.classList.add("yellow");
      message = "Attention – présence faible – participez plus";
    } else {
      row.classList.add("red");
      message = "Exclu – trop d'absences – participez plus";
    }

    row.cells[4].textContent = message;
  });

  // Formulaire
  const form = document.getElementById("addStudentForm");
  const errorsDiv = document.getElementById("formErrors");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorsDiv.innerHTML = "";

    const id = document.getElementById("studentId").value.trim();
    const last = document.getElementById("lastName").value.trim();
    const first = document.getElementById("firstName").value.trim();
    const email = document.getElementById("email").value.trim();

    let errors = [];
    //les erreurs
    if (!/^\d+$/.test(id)) errors.push("ID doit contenir uniquement des chiffres.");
    if (!/^[a-zA-ZÀ-ÿ]+$/.test(last)) errors.push("Nom doit contenir uniquement des lettres.");
    if (!/^[a-zA-ZÀ-ÿ]+$/.test(first)) errors.push("Prénom doit contenir uniquement des lettres.");
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) errors.push("Email invalide.");



    if (errors.length > 0) {
      errorsDiv.innerHTML = errors.map(err => `<p>${err}</p>`).join("");
      return;
    }
    

    // Ajout de l'étudiant
    const newRow = document.createElement("tr");
    newRow.innerHTML = `
      <td>${last}</td>
      <td>${first}</td>
      <td></td>
      <td></td>
      <td>Nouvel étudiant – à compléter</td>
    `;
    newRow.classList.add("yellow");
    tableBody.appendChild(newRow);
    form.reset();

  });
  // Statistiques globales
  const studentCount = tableBody.querySelectorAll("tr").length;
  let totalAbsences = 0;

  tableBody.querySelectorAll("tr").forEach(row => {
    const sessions = row.cells[2].textContent.match(/✓/g) || [];
    const absences = 6 - sessions.length;
    totalAbsences += absences;
  });

  document.getElementById("studentCount").textContent = `Nombre d'étudiants : ${studentCount}`;
  document.getElementById("totalAbsences").textContent = `Total d'absences : ${totalAbsences}`;

  // Schéma circulaire avec Chart.js
  const ctx = document.getElementById("absenceChart").getContext("2d");
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Présences', 'Absences'],
      datasets: [{
        label: 'Présence globale',
        data: [studentCount * 6 - totalAbsences, totalAbsences],
        backgroundColor: ['#4caf50', '#f44336'],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom'
        },
        title: {
          display: true,
          text: 'Répartition globale des présences'
        }
      }
    }
  });
  

});
