let user = "";
let score = 0;
let currentIndex = 0;
let wrongAnswers = [];

const wortliste = [
  { word: "der Besen, Besen", image: "Images/besen.jpg", question: "Wie heisst dieser Gegenstand?" },
  { word: "der Handwischer, Handwischer", image: "Images/handwischer.jpg", question: "Wie heisst dieser Gegenstand?" },
  { word: "die Bodenmarkierung, Bodenmarkierungen", image: "Images/bodenmarkierung.jpg", question: "Wie heisst diese Markierung?" },
  { word: "die Kabelrolle, Kabelrollen", image: "Images/kabelrolle.jpg", question: "Wie heisst dieser Gegenstand?" },
  { word: "die Steckerleiste, Steckerleisten", image: "Images/steckerleiste.jpg", question: "Wie heisst dieser Gegenstand?" },
  { word: "der Schraubstock, Schraubstöcke", image: "Images/schraubstock.jpg", question: "Wie heisst dieses Werkzeug?" },
  { word: "der Hubwagen, Hubwagen", image: "Images/hubwagen.jpg", question: "Wie heisst dieses Gerät?" },
  { word: "der Werkstattwagen, Werkstattwagen", image: "Images/werkstattwagen.jpg", question: "Wie heisst dieser Wagen?" },
  { word: "der Werkstattboy, Werkstattboys", image: "Images/werkstattboy.jpg", question: "Wie heisst dieser Wagen?" },
  { word: "die Werkbank, Werkbänke", image: "Images/werkbank.jpg", question: "Wie heisst dieser Arbeitsplatz?" },
  { word: "die Mulde, Mulden", image: "Images/mulde.jpg", question: "Wie heisst dieser Behälter?" },
  { word: "die Hebebühne, Hebebühnen", image: "Images/hebebühne.jpg", question: "Wie heisst dieses Gerät?" },
  { word: "der Kran, Kräne", image: "Images/kran.jpg", question: "Wie heisst dieses Gerät?" },
  { word: "der Personenlift, Personenlifte", image: "Images/personenlift.jpg", question: "Wie heisst dieses Gerät?" },
  { word: "das Schwerlastregal, Schwerlastregale", image: "Images/schwerlastregal.jpg", question: "Wie heisst dieses Regal?" },
  { word: "die Euro-Palette, Euro-Paletten", image: "Images/euro-palette.jpg", question: "Wie heisst diese Palette?" },
  { word: "der Palettenrahmen, Palettenrahmen", image: "Images/palettenrahmen.jpg", question: "Wie heisst dieser Aufsatz?" },
  { word: "der Garderobenkasten, Garderobenkästen", image: "Images/garderobenkasten.jpg", question: "Wie heisst dieser Schrank?" },
  { word: "das Zeiterfassungssystem, Zeiterfassungssysteme", image: "Images/zeiterfassungssystem.jpg", question: "Wie heisst dieses System?",
    word: "das Absperrband, Absperrbänder", image: "Images/absperrband.jpg", question: "Wie heisst dieses System?"}
];

wortliste.sort(() => Math.random() - 0.5);

function startQuiz() {
  user = document.getElementById("username").value.trim();

  if (user === "") {
    alert("Bitte gib deinen Namen ein!");
    return;
  }

  currentIndex = 0;
  score = 0;
  wrongAnswers = [];

  document.getElementById("start-section").style.display = "none";
  document.getElementById("quiz-section").style.display = "block";

  showQuestion();
}

function showQuestion() {
  if (currentIndex >= wortliste.length) {
    endQuiz();
    return;
  }

  const current = wortliste[currentIndex];

  document.getElementById("progress").innerText = `Frage ${currentIndex + 1} von ${wortliste.length}`;
  document.getElementById("word-image").src = current.image;

  // Updated to use the custom question property from the current word object
  // Uses a fallback sentence if question is not provided
  document.getElementById("question").innerText = current.question || "Wie heisst dieses Objekt?";

  document.getElementById("answer").value = "";
  document.getElementById("feedback").innerText = "";
  document.getElementById("score").innerText = `${user}: ${score} Punkte`;

  document.getElementById("answer").focus();
}

function checkAnswer() {
  const current = wortliste[currentIndex];
  const userAnswer = document.getElementById("answer").value.trim().toLowerCase();

  if (userAnswer === current.word.toLowerCase()) {
    score++;
    document.getElementById("feedback").innerText = "✅ Richtig!";
    document.getElementById("feedback").style.color = "green";
  } else {
    wrongAnswers.push({
      word: current.word,
      image: current.image
    });

    document.getElementById("feedback").innerText = `❌ Falsch! Richtige Antwort: ${current.word}`;
    document.getElementById("feedback").style.color = "red";
  }

  currentIndex++;
  setTimeout(showQuestion, 4000);
}

function endQuiz() {
  let mistakes = "";

  if (wrongAnswers.length > 0) {
    mistakes = "<h3>❌ Fehler:</h3>";
    wrongAnswers.forEach(item => {
      mistakes += `
        <div style="margin:20px;">
          <img src="${item.image}" style="width:200px;height:150px;object-fit:contain;">
          <p><b>${item.word}</b></p>
        </div>
      `;
    });
  }

  document.getElementById("quiz-section").innerHTML = `
    <h2>🎉 Quiz beendet!</h2>
    <p>${user}, du hast ${score} von ${wortliste.length} richtig.</p>
    ${mistakes}
    <button onclick="location.reload()">🔄 Nochmal spielen</button>
  `;
}

// Global Enter Key Listener
document.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    if (document.getElementById("start-section").style.display !== "none") {
      startQuiz();
    } else {
      const confirmBtn = document.getElementById("confirm-btn");
      if (confirmBtn) {
        confirmBtn.click();
      }
    }
  }
});