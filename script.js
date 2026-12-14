let questions = [
  {
    question: "Wofür benutzt man HTML?",
    answer_1: "Um den Inhalt einer Webseite aufzubauen",
    answer_2: "Um Musik aufzunehmen",
    answer_3: "Um Fotos zu bearbeiten",
    answer_4: "Um einen Drucker einzurichten",
    right_answer: 1,
  },
  {
    question: "Welches Tag zeigt ein Bild an?",
    answer_1: "&lt;p&gt;",
    answer_2: "&lt;img&gt;",
    answer_3: "&lt;br&gt;",
    answer_4: "&lt;h1&gt;",
    right_answer: 2,
  },
  {
    question: "Was erstellt das Tag &lt;p&gt;?",
    answer_1: "Ein Bild",
    answer_2: "Einen Link",
    answer_3: "Einen Textabsatz",
    answer_4: "Einen Button",
    right_answer: 3,
  },
  {
    question: "Was erstellt das Tag &lt;button&gt;?",
    answer_1: "Eine Liste",
    answer_2: "Ein Bild",
    answer_3: "Eine Überschrift",
    answer_4: "Eine Schaltfläche",
    right_answer: 4,
  },
  {
    question: "Was erstellt das Tag &lt;a&gt; normalerweise?",
    answer_1: "Einen Link",
    answer_2: "Eine Tabelle",
    answer_3: "Ein Video",
    answer_4: "Ein Eingabefeld",
    right_answer: 1,
  },
  {
    question: "Was macht das Tag &lt;br&gt;?",
    answer_1: "Es zeigt ein Bild an",
    answer_2: "Es beginnt eine neue Zeile",
    answer_3: "Es macht den Text fett",
    answer_4: "Es ändert die Textfarbe",
    right_answer: 2,
  },
  {
    question: "Welche Dateiendung hat eine HTML-Datei normalerweise?",
    answer_1: ".jpg",
    answer_2: ".mp3",
    answer_3: ".html",
    answer_4: ".pdf",
    right_answer: 3,
  },
];

let currentQuestion = 0;

function init() {
  document.getElementById("all-questions").innerHTML = questions.length;
  showQuestion();
}

function showQuestion() {
  let question = questions[currentQuestion];

  document.getElementById("question_text").innerHTML = question["question"];
  document.getElementById("answer_1").innerHTML = question["answer_1"];
  document.getElementById("answer_2").innerHTML = question["answer_2"];
  document.getElementById("answer_3").innerHTML = question["answer_3"];
  document.getElementById("answer_4").innerHTML = question["answer_4"];
}

function answer(selection) {
  let question = questions[currentQuestion];
  let selectedQuestionNumber = selection.slice(-1);

  let idOfRightAnswer = `answer_${question["right_answer"]}`;

  if (selectedQuestionNumber == question["right_answer"]) {
    console.log("Richtige Antwort");
    document.getElementById(selection).parentNode.classList.add("bg-success");
  } else {
    console.log("Falsche Antwort");
    document.getElementById(selection).parentNode.classList.add("bg-danger");
    document
      .getElementById(idOfRightAnswer)
      .parentNode.classList.add("bg-success");
  }

  document.getElementById("next-button").disabled = false;
}

function nextQuestion() {
  let currentQuestionNumber = document.getElementById(
    "number-current-question",
  );
  currentQuestion++;
  showQuestion();

  for (let i = 1; i <= 4; i++) {
    document
      .getElementById(`answer_${i}`)
      .parentNode.classList.remove("bg-success", "bg-danger");
  }
  currentQuestionNumber.innerHTML = currentQuestion + 1;
}
