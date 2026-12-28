const questions = [
    {
    question: "Ist eine Webseite automatisch vertrauenswürdig, wenn sie HTTPS verwendet?",
    answer: false,
    explanation: "HTTPS verschlüsselt die Verbindung, garantiert aber keine Vertrauenswürdigkeit.",
    },
    {
    question: "Ist eine Loginseite automatisch echt, wenn sie genauso aussieht wie die Originalseite?",
    answer: false,
    explanation: "Auch gefälschte Webseiten können das Design einer Originalseite nachahmen."
    },
    {
    question: "Sollte man bei einer unerwarteten E-Mail mit einer dringenden Anmeldeaufforderung die Website lieber direkt über die bekannte Adresse aufrufen?",
    answer: true,
    explanation: "Dadurch vermeidest du möglicherweise manipulierte Links in der E-Mail."
    },
];

let currentQuestion = 0;
let score = 0;

function showQuestion(){
    const question = questions[currentQuestion];

    document.getElementById("quizQuestion").textContent = question.question;
    document.getElementById("quizProgress").textContent = "Frage " + (currentQuestion + 1) + " von " + questions.length;
    document.getElementById("progressBar").value = ((currentQuestion + 1) / questions.length) * 100
}

showQuestion();

function checkAnswer(userAnswer){
    const question = questions[currentQuestion];
    if (userAnswer === question.answer){
        score ++;
        result.textContent = "Richtig! " + question.explanation;
        result.style.color = "#4ade80";
    } else{
        result.textContent = "Falsch! " + question.explanation;
        result.style.color = "#ef4444";
    }
    scoreDisplay.textContent = "Punkte " + score;
    buttonYes.disabled = true;
    buttonNo.disabled = true;
    nextButton.disabled = false;
}

const buttonYes = document.getElementById("answerYes");
const buttonNo = document.getElementById("answerNo");
const result = document.getElementById("quizResult");
const scoreDisplay = document.getElementById("quizScore");
const nextButton = document.getElementById("nextQuestion");
nextButton.disabled = true;
buttonYes.addEventListener("click", function() {
    checkAnswer(true);
});
buttonNo.addEventListener("click", function() {
    checkAnswer(false);
});
nextButton.addEventListener("click", function() {
    currentQuestion ++;
nextButton.disabled = true;

    if (currentQuestion < questions.length){
        result.textContent = ""
        showQuestion()
        buttonYes.disabled = false;
        buttonNo.disabled = false;
        nextButton.disabled = true;
} else{
        document.getElementById("quizQuestion").textContent = "Quiz abgeschlossen!";
        
        result.textContent = "Du hast " + score + " von " + questions.length + " Fragen richtig beantwortet.";
        result.style.color = "#ffffff";
        buttonYes.disabled = true;
        buttonNo.disabled = true;
        nextButton.disabled = true;
    }
});
