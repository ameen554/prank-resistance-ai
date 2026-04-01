const landingScreen = document.getElementById("landing-screen");
const nameScreen = document.getElementById("name-screen");
const questionScreen = document.getElementById("question-screen");
const analysisScreen = document.getElementById("analysis-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const beginScanBtn = document.getElementById("begin-scan-btn");
const restartBtn = document.getElementById("restart-btn");
const notesBtn = document.getElementById("notes-btn");

const nameInput = document.getElementById("name-input");
const nameWarning = document.getElementById("name-warning");

const questionTitle = document.getElementById("question-title");
const questionSubtitle = document.getElementById("question-subtitle");
const answerButtons = document.getElementById("answer-buttons");
const reactionText = document.getElementById("reaction-text");

const progressFill = document.getElementById("progress-fill");
const progressPercent = document.getElementById("progress-percent");
const analysisText = document.getElementById("analysis-text");

const resultHeading = document.getElementById("result-heading");
const resultSubtitle = document.getElementById("result-subtitle");

const prankScore = document.getElementById("prank-score");
const suspicionScore = document.getElementById("suspicion-score");
const foolabilityScore = document.getElementById("foolability-score");
const roastScore = document.getElementById("roast-score");

const notesBox = document.getElementById("notes-box");
const notesList = document.getElementById("notes-list");

let userName = "";
let currentQuestionIndex = 0;
let userAnswers = [];

const questions = [
  {
    question: "Someone sends you a random link and says 'open this'. What do you do?",
    subtitle: "Choose your natural survival response.",
    answers: [
      { text: "Ignore it like a responsible citizen", reaction: "Good. Basic life skills are present.", type: "smart" },
      { text: "Open immediately. Why fear?", reaction: "Unnecessary confidence detected, boss.", type: "chaotic" },
      { text: "Ask 14 questions first", reaction: "Solid overthinking with protective instincts.", type: "suspicious" },
      { text: "Reply with 'nice try'", reaction: "Defensive sarcasm level: healthy.", type: "sarcastic" }
    ]
  },
  {
    question: "When someone says 'trust me', your first internal response is:",
    subtitle: "Please answer honestly. Drama is allowed.",
    answers: [
      { text: "No chance", reaction: "Excellent. Suspicion engine is fully charged.", type: "suspicious" },
      { text: "For what exactly?", reaction: "Cross-questioning behavior confirmed.", type: "smart" },
      { text: "Definitely some bakchodi is coming", reaction: "Threat prediction system is active.", type: "suspicious" },
      { text: "Continue, I want to see the nonsense", reaction: "Controlled chaos tolerance detected.", type: "sarcastic" }
    ]
  },
  {
    question: "How easy is it to impress you, honestly?",
    subtitle: "This directly affects your overall foolability score.",
    answers: [
      { text: "Very easy if the vibe is good", reaction: "Emotional loophole located.", type: "easy" },
      { text: "Depends on the effort", reaction: "Standards exist, but negotiable.", type: "smart" },
      { text: "Hard. Very hard.", reaction: "Resistance settings increased.", type: "suspicious" },
      { text: "Near impossible. Don't waste battery.", reaction: "Unnecessarily difficult human confirmed.", type: "sarcastic" }
    ]
  },
  {
    question: "Your default mode in life is basically:",
    subtitle: "Select the most stable operating condition.",
    answers: [
      { text: "Calm outside, chaos inside", reaction: "Standard functional instability observed.", type: "smart" },
      { text: "Always suspicious", reaction: "Brain has no trust mode. Respect.", type: "suspicious" },
      { text: "Sarcastic with everyone", reaction: "Verbal self-defense system fully online.", type: "sarcastic" },
      { text: "Mentally on leave", reaction: "System running on emotional low battery.", type: "chaotic" }
    ]
  },
  {
    question: "When something feels too planned, your reaction is:",
    subtitle: "Final checkpoint before behavioral verdict.",
    answers: [
      { text: "Maybe it's genuine", reaction: "Optimism found in dangerous quantity.", type: "easy" },
      { text: "I test it properly", reaction: "Smart checking behavior confirmed.", type: "smart" },
      { text: "I will break the pattern just because", reaction: "Chaotic intelligence pattern found.", type: "chaotic" },
      { text: "I mentally exit the situation", reaction: "Advanced self-preservation detected.", type: "suspicious" }
    ]
  }
];

const analysisMessages = [
  "Initializing full-time overthinking scan...",
  "Reading response patterns...",
  "Checking trust issues...",
  "Measuring sarcasm density...",
  "Calculating prank resistance...",
  "Detecting emotional side-eye...",
  "Evaluating bakchodi tolerance...",
  "Cross-checking suspicious behavior...",
  "Running advanced overanalysis model...",
  "Finalizing difficult-person report..."
];

function showScreen(screenToShow) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach(screen => screen.classList.remove("active"));
  screenToShow.classList.add("active");
}

startBtn.addEventListener("click", () => {
  showScreen(nameScreen);
});

beginScanBtn.addEventListener("click", () => {
  const enteredName = nameInput.value.trim();

  if (enteredName === "") {
    nameWarning.textContent = "At least enter your name. System cannot do bakchodi blindly.";
    return;
  }

  userName = enteredName;
  nameWarning.textContent = "";
  currentQuestionIndex = 0;
  userAnswers = [];
  notesBox.classList.add("hidden");

  showScreen(questionScreen);
  loadQuestion();
});

restartBtn.addEventListener("click", () => {
  userName = "";
  currentQuestionIndex = 0;
  userAnswers = [];
  nameInput.value = "";
  reactionText.textContent = "";
  progressFill.style.width = "0%";
  progressPercent.textContent = "0%";
  analysisText.textContent = "Initializing scan...";
  notesBox.classList.add("hidden");
  notesList.innerHTML = "";
  showScreen(landingScreen);
});

notesBtn.addEventListener("click", () => {
  notesBox.classList.toggle("hidden");
});

nameInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    beginScanBtn.click();
  }
});

function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questionTitle.textContent = currentQuestion.question;
  questionSubtitle.textContent = currentQuestion.subtitle;
  reactionText.textContent = "";
  answerButtons.innerHTML = "";

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.classList.add("answer-btn");
    button.textContent = answer.text;

    button.addEventListener("click", () => handleAnswer(answer));

    answerButtons.appendChild(button);
  });
}

function handleAnswer(answer) {
  reactionText.textContent = answer.reaction;
  userAnswers.push(answer.type);

  const allButtons = document.querySelectorAll(".answer-btn");
  allButtons.forEach(button => {
    button.disabled = true;
    button.style.opacity = "0.7";
    button.style.cursor = "not-allowed";
  });

  setTimeout(() => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
      loadQuestion();
    } else {
      startAnalysis();
    }
  }, 1600);
}

function startAnalysis() {
  showScreen(analysisScreen);

  let progress = 0;
  let messageIndex = 0;

  progressFill.style.width = "0%";
  progressPercent.textContent = "0%";
  analysisText.textContent = analysisMessages[0];

  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 4;

    if (progress > 100) progress = 100;

    progressFill.style.width = `${progress}%`;
    progressPercent.textContent = `${progress}%`;

    if (messageIndex < analysisMessages.length - 1 && progress > (messageIndex + 1) * 10) {
      messageIndex++;
      analysisText.textContent = analysisMessages[messageIndex];
    }

    if (progress >= 100) {
      clearInterval(interval);

      setTimeout(() => {
        showResults();
      }, 1000);
    }
  }, 300);
}

function showResults() {
  resultHeading.textContent = `Analysis Complete, ${userName}`;
  resultSubtitle.textContent = `${userName}'s prank resistance profile has been processed with unnecessary confidence.`;

  const smartCount = userAnswers.filter(a => a === "smart").length;
  const suspiciousCount = userAnswers.filter(a => a === "suspicious").length;
  const sarcasticCount = userAnswers.filter(a => a === "sarcastic").length;
  const chaoticCount = userAnswers.filter(a => a === "chaotic").length;
  const easyCount = userAnswers.filter(a => a === "easy").length;

  let prankResistance = 88 + suspiciousCount * 3 + smartCount * 2 + sarcasticCount * 2 - easyCount * 5;
  prankResistance = Math.max(72, Math.min(prankResistance, 99));

  let foolability = 18 - suspiciousCount * 3 - smartCount * 2 - sarcasticCount * 2 + easyCount * 5;
  foolability = Math.max(1, Math.min(foolability, 28));

  let suspicionLevel = "Medium";
  if (suspiciousCount >= 2) suspicionLevel = "Too Much";
  else if (suspiciousCount >= 1 || sarcasticCount >= 2) suspicionLevel = "High";

  let roastDefense = "Stable";
  if (sarcasticCount >= 2) roastDefense = "Dangerous";
  else if (sarcasticCount >= 1 || smartCount >= 2) roastDefense = "Strong";

  prankScore.textContent = `${prankResistance}%`;
  suspicionScore.textContent = suspicionLevel;
  foolabilityScore.textContent = `${foolability}%`;
  roastScore.textContent = roastDefense;

  generateNotes({
    smartCount,
    suspiciousCount,
    sarcasticCount,
    chaoticCount,
    easyCount
  });

  showScreen(resultScreen);
}

function generateNotes(data) {
  notesList.innerHTML = "";

  const notes = [];

  notes.push("Subject is not easy to fool. Standard tricks will get rejected immediately.");
  notes.push("Basic prank methods are unlikely to survive first contact.");

  if (data.suspiciousCount >= 2) {
    notes.push("Suspicion level is unnecessarily high, but understandable.");
  }

  if (data.sarcasticCount >= 2) {
    notes.push("Sarcasm appears to be the first line of emotional defense.");
  }

  if (data.smartCount >= 2) {
    notes.push("Over-analysis and pattern checking are active at all times.");
  }

  if (data.chaoticCount >= 2) {
    notes.push("Subject may act unpredictably just for personal entertainment.");
  }

  if (data.easyCount >= 1) {
    notes.push("A small weakness toward effort-based nonsense has been identified.");
  }

  notes.push("Final conclusion: ordinary bakchodi will not work here.");

  notes.forEach(note => {
    const li = document.createElement("li");
    li.textContent = note;
    notesList.appendChild(li);
  });
}