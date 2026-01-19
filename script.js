// Mock Data with 7 Categories (10 items each)
const questionsData = {
  abstract: [
    {
      id: 1,
      category: "Abstract Reasoning",
      question: "1. Shape Rotation\nA square rotates 90° clockwise each step.\n🟦 (upright) → 🟦 (tilted right) → 🟦 (upside down) → ?",
      options: ["Upright again", "Tilted left", "Tilted right", "Upside down"],
      correct: 1 // B
    },
    {
      id: 2,
      category: "Abstract Reasoning",
      question: "2. Number of Shapes\n●\n●●\n●●●\n●●●●\nNext?",
      options: ["●●●●●", "●●●", "●●", "●●●●●●"],
      correct: 0 // A
    },
    {
      id: 3,
      category: "Abstract Reasoning",
      question: "3. Dot Movement\nA dot in a circle moves around the edges:\nTop → Right → Bottom → Left → ?",
      options: ["Top", "Bottom", "Center", "Right"],
      correct: 0 // A
    },
    {
      id: 4,
      category: "Abstract Reasoning",
      question: "4. Alternating Shapes\n▲ ● ▲ ● ▲ ● ?",
      options: ["▲", "●", "▲▲", "●●"],
      correct: 0 // A
    },
    {
      id: 5,
      category: "Abstract Reasoning",
      question: "5. Increasing Sides\nTriangle → Square → Pentagon → Hexagon → ?",
      options: ["Triangle", "Octagon", "Heptagon", "Nonagon"],
      correct: 2 // C
    },
    {
      id: 6,
      category: "Abstract Reasoning",
      question: "6. Mirror Pattern\nLeft arrow ←\nNext: double‑left arrow ⇐\nNext: triple-left arrow ⇚\nNext?",
      options: ["←", "⇐", "⇚", "⇜ (four arrows left)"],
      correct: 3 // D
    },
    {
      id: 7,
      category: "Abstract Reasoning",
      question: "7. Missing Middle\n□ ● □\n□ □ ●\n● □ □\n? □ □\nWhat should the missing shape be?",
      options: ["□", "●", "▲", "○"],
      correct: 0 // A
    },
    {
      id: 8,
      category: "Abstract Reasoning",
      question: "8. Shrinking Shapes\nLarge circle ○ → medium circle ◯ → small circle ● → ?",
      options: ["● (same size)", "○ (large again)", "◯ (medium again)", "▲"],
      correct: 1 // B
    },
    {
      id: 9,
      category: "Abstract Reasoning",
      question: "9. Number Pattern\n2 shapes → 4 shapes → 8 shapes → ?",
      options: ["6", "10", "12", "16"],
      correct: 3 // D
    },
    {
      id: 10,
      category: "Abstract Reasoning",
      question: "10. Opposite Movement\nA line moves:\nLeft → Right → Left → Right → ?",
      options: ["Left", "Right", "Up", "Down"],
      correct: 0 // A
    }
  ],
  logical: [
    {
      id: 1,
      category: "Logical Reasoning",
      question: "1. Series Completion\nWhich number comes next in the series?\n2, 4, 8, 16, ___",
      options: ["18", "24", "32", "34"],
      correct: 2 // C
    },
    {
      id: 2,
      category: "Logical Reasoning",
      question: "2. Classification\nFind the odd one out.",
      options: ["Hammer", "Saw", "Screwdriver", "Ruler"],
      correct: 3 // D
    },
    {
      id: 3,
      category: "Logical Reasoning",
      question: "3. Syllogism\nIf ALL carpenters are builders and some builders are engineers, which statement is true?",
      options: ["All engineers are carpenters", "Some carpenters may be engineers", "No carpenter is an engineer", "All builders are carpenters"],
      correct: 1 // B
    },
    {
      id: 4,
      category: "Logical Reasoning",
      question: "4. Classification\nWhich word does NOT belong to the group?",
      options: ["Square", "Circle", "Triangle", "Cube"],
      correct: 3 // D
    },
    {
      id: 5,
      category: "Logical Reasoning",
      question: "5. Analogy\nChoose the correct analogy:\nPencil : Write :: Knife : ___",
      options: ["Cut", "Sharp", "Hold", "Steel"],
      correct: 0 // A
    },
    {
      id: 6,
      category: "Logical Reasoning",
      question: "6. Letter Pattern\nWhat comes next in the pattern?\nA, C, E, G, ___",
      options: ["H", "I", "J", "K"],
      correct: 1 // B
    },
    {
      id: 7,
      category: "Logical Reasoning",
      question: "7. Problem Solving\nIf it takes 3 workers 6 days to finish a job, how many days will it take 6 workers (same rate)?",
      options: ["1", "2", "3", "6"],
      correct: 2 // C
    },
    {
      id: 8,
      category: "Logical Reasoning",
      question: "8. Analogy\nChoose the correct relationship:\nDoctor : Hospital :: Teacher : ___",
      options: ["Student", "School", "Classroom", "Lesson"],
      correct: 1 // B
    },
    {
      id: 9,
      category: "Logical Reasoning",
      question: "9. Geometry/Logic\nWhich figure has the greatest number of sides?",
      options: ["Triangle", "Quadrilateral", "Pentagon", "Hexagon"],
      correct: 3 // D
    },
    {
      id: 10,
      category: "Logical Reasoning",
      question: "10. Deductive Logic\nIf the statement is TRUE, which option must also be true?\nAll machines need energy. A generator is a machine.",
      options: ["A generator does not need energy", "Some machines are generators", "A generator needs energy", "Energy is a machine"],
      correct: 2 // C
    }
  ],
  mechanical: [
    {
      id: 1,
      category: "Mechanical Reasoning",
      question: "1. Which simple machine is used to lift heavy objects by pulling down?",
      options: ["Inclined plane", "Pulley", "Wheel and axle", "Screw"],
      correct: 1 // B
    },
    {
      id: 2,
      category: "Mechanical Reasoning",
      question: "2. A longer wrench makes it easier to loosen a tight bolt because it provides more _____.",
      options: ["Speed", "Energy", "Force", "Torque"],
      correct: 3 // D
    },
    {
      id: 3,
      category: "Mechanical Reasoning",
      question: "3. What happens to pressure when the same force is applied over a smaller area?",
      options: ["Pressure decreases", "Pressure stays the same", "Pressure increases", "Pressure disappears"],
      correct: 2 // C
    },
    {
      id: 4,
      category: "Mechanical Reasoning",
      question: "4. Gears A and B mesh together. If A turns clockwise, B will turn _____.",
      options: ["Clockwise", "Counterclockwise", "Faster", "Slower"],
      correct: 1 // B
    },
    {
      id: 5,
      category: "Mechanical Reasoning",
      question: "5. Which tool is best for tightening screws?",
      options: ["Hammer", "Pliers", "Screwdriver", "Wrench"],
      correct: 2 // C
    },
    {
      id: 6,
      category: "Mechanical Reasoning",
      question: "6. A heavy box is pushed up a ramp. The ramp reduces the amount of ____ needed.",
      options: ["Time", "Force", "Distance", "Weight"],
      correct: 1 // B
    },
    {
      id: 7,
      category: "Mechanical Reasoning",
      question: "7. Which material is the best conductor of electricity?",
      options: ["Rubber", "Plastic", "Wood", "Copper"],
      correct: 3 // D
    },
    {
      id: 8,
      category: "Mechanical Reasoning",
      question: "8. When friction increases, motion becomes _____.",
      options: ["Faster", "Easier", "Slower", "Impossible"],
      correct: 2 // C
    },
    {
      id: 9,
      category: "Mechanical Reasoning",
      question: "9. A seesaw works based on what principle?",
      options: ["Pulley", "Lever", "Wheel", "Gear"],
      correct: 1 // B
    },
    {
      id: 10,
      category: "Mechanical Reasoning",
      question: "10. Which device converts electrical energy into mechanical energy?",
      options: ["Generator", "Battery", "Motor", "Transformer"],
      correct: 2 // C
    }
  ],
  numerical: [
    {
      id: 1,
      category: "Numerical Reasoning",
      question: "1. What is 25% of 200?",
      options: ["25", "40", "50", "75"],
      correct: 2 // C
    },
    {
      id: 2,
      category: "Numerical Reasoning",
      question: "2. 6 × 8 ÷ 4 = ____",
      options: ["10", "12", "14", "16"],
      correct: 1 // B
    },
    {
      id: 3,
      category: "Numerical Reasoning",
      question: "3. What comes next: 2, 4, 8, 16, ___",
      options: ["18", "24", "32", "64"],
      correct: 2 // C
    },
    {
      id: 4,
      category: "Numerical Reasoning",
      question: "4. If a pen costs ₱12, how much do 5 pens cost?",
      options: ["₱50", "₱60", "₱65", "₱70"],
      correct: 1 // B
    },
    {
      id: 5,
      category: "Numerical Reasoning",
      question: "5. 3/4 is equal to ____",
      options: ["0.25", "0.5", "0.75", "1.25"],
      correct: 2 // C
    },
    {
      id: 6,
      category: "Numerical Reasoning",
      question: "6. What is 120 − 45?",
      options: ["65", "75", "85", "95"],
      correct: 1 // B
    },
    {
      id: 7,
      category: "Numerical Reasoning",
      question: "7. The average of 10 and 20 is ____",
      options: ["12", "15", "18", "20"],
      correct: 1 // B
    },
    {
      id: 8,
      category: "Numerical Reasoning",
      question: "8. Which is the largest?",
      options: ["0.6", "2/3", "0.55", "0.58"],
      correct: 1 // B
    },
    {
      id: 9,
      category: "Numerical Reasoning",
      question: "9. 9² = ____",
      options: ["18", "27", "72", "81"],
      correct: 3 // D
    },
    {
      id: 10,
      category: "Numerical Reasoning",
      question: "10. If x = 5, what is 2x + 3?",
      options: ["10", "11", "13", "15"],
      correct: 2 // C
    }
  ],
  spatial: [
    {
      id: 1,
      category: "Spatial Reasoning",
      question: "1. Which object results when a square is folded into a box?",
      options: ["Cone", "Cylinder", "Cube", "Pyramid"],
      correct: 2 // C
    },
    {
      id: 2,
      category: "Spatial Reasoning",
      question: "2. Which shape has all sides equal?",
      options: ["Rectangle", "Trapezoid", "Square", "Oval"],
      correct: 2 // C
    },
    {
      id: 3,
      category: "Spatial Reasoning",
      question: "3. If a shape is rotated 90°, what changes?",
      options: ["Size", "Color", "Position", "Shape"],
      correct: 2 // C
    },
    {
      id: 4,
      category: "Spatial Reasoning",
      question: "4. Which is a 3-D shape?",
      options: ["Triangle", "Circle", "Cube", "Square"],
      correct: 2 // C
    },
    {
      id: 5,
      category: "Spatial Reasoning",
      question: "5. How many faces does a cube have?",
      options: ["4", "5", "6", "8"],
      correct: 2 // C
    },
    {
      id: 6,
      category: "Spatial Reasoning",
      question: "6. Which shape can roll?",
      options: ["Cube", "Pyramid", "Cylinder", "Prism"],
      correct: 2 // C
    },
    {
      id: 7,
      category: "Spatial Reasoning",
      question: "7. Which is a mirror image of the letter “F”?",
      options: ["F", "ꟻ", "E", "P"],
      correct: 1 // B
    },
    {
      id: 8,
      category: "Spatial Reasoning",
      question: "8. A rectangle cut diagonally becomes two _____.",
      options: ["Squares", "Circles", "Triangles", "Ovals"],
      correct: 2 // C
    },
    {
      id: 9,
      category: "Spatial Reasoning",
      question: "9. Which has the greatest volume?",
      options: ["Flat square", "Line", "Cube", "Triangle"],
      correct: 2 // C
    },
    {
      id: 10,
      category: "Spatial Reasoning",
      question: "10. Which shape has no corners?",
      options: ["Square", "Triangle", "Rectangle", "Circle"],
      correct: 3 // D
    }
  ],
  verbal: [
    {
      id: 1,
      category: "Verbal Reasoning",
      question: "1. Choose the synonym of FAST.",
      options: ["Slow", "Quick", "Late", "Calm"],
      correct: 1 // B
    },
    {
      id: 2,
      category: "Verbal Reasoning",
      question: "2. Choose the antonym of HAPPY.",
      options: ["Glad", "Angry", "Sad", "Excited"],
      correct: 2 // C
    },
    {
      id: 3,
      category: "Verbal Reasoning",
      question: "3. Book is to read as food is to _____.",
      options: ["Cook", "Eat", "Buy", "Taste"],
      correct: 1 // B
    },
    {
      id: 4,
      category: "Verbal Reasoning",
      question: "4. Choose the correctly spelled word.",
      options: ["Recieve", "Receeve", "Receive", "Receve"],
      correct: 2 // C
    },
    {
      id: 5,
      category: "Verbal Reasoning",
      question: "5. Which word does NOT belong?",
      options: ["Dog", "Cat", "Bird", "Chair"],
      correct: 3 // D
    },
    {
      id: 6,
      category: "Verbal Reasoning",
      question: "6. Teacher is to school as doctor is to _____.",
      options: ["Office", "Clinic", "Market", "Home"],
      correct: 1 // B
    },
    {
      id: 7,
      category: "Verbal Reasoning",
      question: "7. Choose the best meaning of BRIEF.",
      options: ["Long", "Short", "Wide", "Loud"],
      correct: 1 // B
    },
    {
      id: 8,
      category: "Verbal Reasoning",
      question: "8. Which sentence is correct?",
      options: ["He don’t like milk.", "He doesn’t like milk.", "He not like milk.", "He don’t likes milk."],
      correct: 1 // B
    },
    {
      id: 9,
      category: "Verbal Reasoning",
      question: "9. Choose the synonym of BEGIN.",
      options: ["End", "Stop", "Start", "Finish"],
      correct: 2 // C
    },
    {
      id: 10,
      category: "Verbal Reasoning",
      question: "10. Which word means careful use of money?",
      options: ["Waste", "Budget", "Spend", "Borrow"],
      correct: 1 // B
    }
  ],
  pare: [
    {
      id: 1,
      category: "PARE",
      question: "1. Which number is different?",
      options: ["3333", "3333", "3338", "3333"],
      correct: 2 // C
    },
    {
      id: 2,
      category: "PARE",
      question: "2. Which word is misspelled?",
      options: ["Teacher", "Student", "Schhol", "Classroom"],
      correct: 2 // C
    },
    {
      id: 3,
      category: "PARE",
      question: "3. Which symbol is different?",
      options: ["@", "@", "#", "@"],
      correct: 2 // C
    },
    {
      id: 4,
      category: "PARE",
      question: "4. Which pair is NOT identical?",
      options: ["AB12", "AB12", "AB21", "AB12"],
      correct: 2 // C
    },
    {
      id: 5,
      category: "PARE",
      question: "5. Which letter is missing? A B C ___ E",
      options: ["D", "F", "G", "H"],
      correct: 0 // A
    },
    {
      id: 6,
      category: "PARE",
      question: "6. Which time is earlier?",
      options: ["3:45 PM", "2:30 PM", "4:00 PM", "5:15 PM"],
      correct: 1 // B
    },
    {
      id: 7,
      category: "PARE",
      question: "7. Which word has extra letter?",
      options: ["Apple", "Bananna", "Orange", "Mango"],
      correct: 1 // B
    },
    {
      id: 8,
      category: "PARE",
      question: "8. Which number is largest?",
      options: ["0.89", "0.098", "0.9", "0.09"],
      correct: 2 // C
    },
    {
      id: 9,
      category: "PARE",
      question: "9. Which is NOT a capital letter?",
      options: ["A", "B", "c", "D"],
      correct: 2 // C
    },
    {
      id: 10,
      category: "PARE",
      question: "10. Which figure has more sides?",
      options: ["Triangle", "Square", "Pentagon", "Circle"],
      correct: 2 // C
    }
  ]
};



// Order of Sub-Tests
const categoryOrder = ['abstract', 'logical', 'mechanical', 'numerical', 'spatial', 'verbal', 'pare'];

// State
const state = {
  currentScreen: 'login',
  user: null,
  currentCategory: 'abstract', // default
  nextCategory: null,
  currentQuestionIndex: 0,
  answers: [],
  timer: 600, // 10 minutes default
  timerInterval: null,
  generalInfoComplete: false,
  edqComplete: false,
  completedCategories: [],
  scores: {} // Store scores per category
};

// DOM Elements
const screens = {
  login: document.getElementById('login-screen'),
  dashboard: document.getElementById('dashboard-screen'),
  genInfo: document.getElementById('gen-info-screen'),
  edq: document.getElementById('edq-screen'),
  start: document.getElementById('start-screen'),
  quiz: document.getElementById('quiz-screen'),
  result: document.getElementById('result-screen')
};

// Login Logic
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorMsg = document.getElementById('login-error');

  if (username && password) {
    state.user = username;
    errorMsg.classList.add('hidden');
    switchScreen('dashboard');
  } else {
    errorMsg.classList.remove('hidden');
    const form = document.getElementById('login-form');
    form.classList.add('animate-pulse');
    setTimeout(() => form.classList.remove('animate-pulse'), 500);
  }
});

// Dashboard Logic
document.getElementById('btn-gen-info').addEventListener('click', () => {
  if (!state.generalInfoComplete) {
    switchScreen('genInfo');
  }
});

// General Information Form Logic
document.getElementById('gen-info-form').addEventListener('submit', (e) => {
  e.preventDefault();
  state.generalInfoComplete = true;
  
  const statusEl = document.getElementById('status-gen-info');
  statusEl.textContent = 'Completed';
  statusEl.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-600';
  
  document.getElementById('edq-locked').classList.add('hidden');
  document.getElementById('btn-edq').classList.remove('hidden');

  alert('General Information saved successfully! Part II is now unlocked.');
  switchScreen('dashboard');
});

document.getElementById('back-to-dashboard').addEventListener('click', () => {
  switchScreen('dashboard');
});

// EDQ Logic
document.getElementById('btn-edq').addEventListener('click', () => {
  switchScreen('edq');
});

document.getElementById('edq-back').addEventListener('click', () => {
  switchScreen('dashboard');
});

document.getElementById('edq-form').addEventListener('submit', (e) => {
  e.preventDefault();
  state.edqComplete = true;
  const statusEl = document.getElementById('status-edq');
  statusEl.textContent = 'Completed';
  statusEl.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-600';
  alert('EDQ saved successfully!');
  switchScreen('dashboard');
});

// Category Selection Logic (Global function for onclick)
window.selectCategory = function(category) {
  if (!state.generalInfoComplete) {
    alert("Please complete Part I: General Information first.");
    return;
  }
  if (!state.edqComplete) {
    alert("Please complete Part II: EDQ first.");
    return;
  }

  const catIdx = categoryOrder.indexOf(category);
  if (catIdx > 0) {
    const prevCategory = categoryOrder[catIdx - 1];
    if (!state.completedCategories.includes(prevCategory)) {
      alert(`Please complete ${questionsData[prevCategory][0].category} first.`);
      return;
    }
  }

  state.currentCategory = category;
  
  // Update Start Screen info
  const catData = questionsData[category];
  const catName = catData[0].category;
  
  const mainTitle = document.getElementById('main-title');
  const subtitle = document.getElementById('subtitle');
  const qCount = document.getElementById('start-questions-count');
  const duration = document.getElementById('start-duration');

  if (mainTitle) mainTitle.textContent = catName;
  if (subtitle) subtitle.textContent = "General Scholastic Aptitude";
  if (qCount) qCount.textContent = catData.length;
  if (duration) duration.textContent = "10m";

  switchScreen('start');
};

// Navigation Logic
function switchScreen(screenName) {
  Object.values(screens).forEach(el => el.classList.add('hidden'));
  screens[screenName].classList.remove('hidden');
  state.currentScreen = screenName;

  if (screenName === 'quiz') {
    startQuiz();
  } else if (screenName === 'result') {
    showResults();
  }
}

document.getElementById('start-btn').addEventListener('click', () => {
  switchScreen('quiz');
});

// Quiz Logic
function startQuiz() {
  state.currentQuestionIndex = 0;
  const currentQuestions = questionsData[state.currentCategory];
  state.answers = new Array(currentQuestions.length).fill(null);
  state.timer = 600; // 10 minutes fixed per category
  
  renderQuestion();
  startTimer();
  updateProgress();
}

function renderQuestion() {
  const currentQuestions = questionsData[state.currentCategory];
  const q = currentQuestions[state.currentQuestionIndex];
  
  document.getElementById('question-category').textContent = q.category;
  document.getElementById('question-text').textContent = q.question;
  document.getElementById('current-question-num').textContent = state.currentQuestionIndex + 1;
  document.getElementById('q-progress').textContent = `${state.currentQuestionIndex + 1}/${currentQuestions.length}`;

  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = `option-btn w-full text-left p-4 rounded-xl border-2 border-gray-100 hover:border-emerald-200 bg-gray-50 hover:bg-white transition-all group`;
    
    if (state.answers[state.currentQuestionIndex] === idx) {
      btn.classList.add('border-emerald-500', 'bg-emerald-50');
      btn.classList.remove('border-gray-100', 'bg-gray-50');
    }

    btn.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-full border-2 ${state.answers[state.currentQuestionIndex] === idx ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-gray-300 text-gray-500'} flex items-center justify-center font-bold text-sm transition-colors">
          ${String.fromCharCode(65 + idx)}
        </div>
        <span class="text-gray-700 font-medium ${state.answers[state.currentQuestionIndex] === idx ? 'text-emerald-900' : ''}">${opt}</span>
      </div>
    `;

    btn.onclick = () => selectOption(idx);
    optionsContainer.appendChild(btn);
  });

  document.getElementById('prev-btn').disabled = state.currentQuestionIndex === 0;
  document.getElementById('next-btn').textContent = state.currentQuestionIndex === currentQuestions.length - 1 ? 'Finish' : 'Next';
}

function selectOption(idx) {
  state.answers[state.currentQuestionIndex] = idx;
  renderQuestion();
}

document.getElementById('prev-btn').addEventListener('click', () => {
  if (state.currentQuestionIndex > 0) {
    state.currentQuestionIndex--;
    renderQuestion();
    updateProgress();
  }
});

document.getElementById('next-btn').addEventListener('click', () => {
  const currentQuestions = questionsData[state.currentCategory];
  
  // Validation: Check if answered
  if (state.answers[state.currentQuestionIndex] === null || state.answers[state.currentQuestionIndex] === undefined) {
    alert("Please select an answer before proceeding.");
    return;
  }

  if (state.currentQuestionIndex < currentQuestions.length - 1) {
    state.currentQuestionIndex++;
    renderQuestion();
    updateProgress();
  } else {
    finishQuiz();
  }
});

function updateProgress() {
  const currentQuestions = questionsData[state.currentCategory];
  const progress = ((state.currentQuestionIndex + 1) / currentQuestions.length) * 100;
  document.getElementById('progress-bar').style.width = `${progress}%`;
}

// Timer Logic
function startTimer() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  
  const timerDisplay = document.getElementById('timer');
  
  state.timerInterval = setInterval(() => {
    state.timer--;
    
    const minutes = Math.floor(state.timer / 60);
    const seconds = state.timer % 60;
    
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    if (state.timer <= 60) { // Warning last 1 min
      timerDisplay.classList.add('text-red-600', 'timer-warning');
    } else {
      timerDisplay.classList.remove('text-red-600', 'timer-warning');
    }
    
    if (state.timer <= 0) {
      finishQuiz();
    }
  }, 1000);
}

function finishQuiz() {
  clearInterval(state.timerInterval);
  switchScreen('result');
}

function showResults() {
  let score = 0;
  const currentQuestions = questionsData[state.currentCategory];
  state.answers.forEach((ans, idx) => {
    if (ans === currentQuestions[idx].correct) score++;
  });

  // Store score and mark complete
  state.scores[state.currentCategory] = score;
  if (!state.completedCategories.includes(state.currentCategory)) {
    state.completedCategories.push(state.currentCategory);
  }

  const percentage = Math.round((score / currentQuestions.length) * 100);
  
  document.getElementById('score-display').textContent = `${score}/${currentQuestions.length}`;
  document.getElementById('percentage-display').textContent = `${percentage}%`;
  
  // Determine Next Category
  const currentIdx = categoryOrder.indexOf(state.currentCategory);
  const resultBtn = document.getElementById('result-action-btn');
  
  const interpretationDiv = document.getElementById('result-interpretation');
  const recommendationsDiv = document.getElementById('result-recommendations');
  const graphSection = document.getElementById('result-graph');
  const submitBtn = document.getElementById('submit-results-btn');
  const takeAnotherBtn = document.getElementById('take-another-response-btn');

  // Hide by default
  interpretationDiv.classList.add('hidden');
  recommendationsDiv.classList.add('hidden');
  graphSection.classList.add('hidden');
  submitBtn.classList.add('hidden');
  takeAnotherBtn.classList.add('hidden');

  if (currentIdx !== -1 && currentIdx < categoryOrder.length - 1) {
    const nextKey = categoryOrder[currentIdx + 1];
    const nextName = questionsData[nextKey][0].category;
    state.nextCategory = nextKey;
    
    resultBtn.textContent = `Proceed to ${nextName}`;
    resultBtn.onclick = () => {
      selectCategory(nextKey);
    };
  } else {
    // All done!
    state.nextCategory = null;
    resultBtn.textContent = 'Return to Dashboard';
    resultBtn.onclick = () => {
      switchScreen('dashboard');
    };

    // Show Interpretation and Recommendations
    generateFinalResults();
    interpretationDiv.classList.remove('hidden');
    recommendationsDiv.classList.remove('hidden');
    takeAnotherBtn.classList.remove('hidden');
    
    takeAnotherBtn.onclick = () => {
      if(confirm("Are you sure you want to take another response? This will clear all current progress.")) {
        window.location.reload();
      }
    };
  }
}

function generateFinalResults() {
  const scores = state.scores;
  
  // 1. Interpretation
  const sortedCategories = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topCategory = sortedCategories[0];
  const catName = questionsData[topCategory[0]] ? questionsData[topCategory[0]][0].category : 'Unknown';
  
  const interpretationText = document.getElementById('interpretation-text');
  interpretationText.textContent = `You performed best in ${catName} with a score of ${topCategory[1]}/10. This indicates strong potential in fields requiring this skill.`;

  // 2. Recommendations logic
  // Calculate potential for each strand (Weighted simple algorithm)
  const strandScores = {
    'STEM (Science, Tech, Eng, Math)': (scores.abstract || 0) + (scores.logical || 0) + (scores.numerical || 0) + (scores.spatial || 0) + (scores.mechanical || 0),
    'ABM (Business & Management)': ((scores.numerical || 0) * 2) + (scores.logical || 0),
    'HUMSS (Humanities & Social Sci)': ((scores.verbal || 0) * 2) + (scores.logical || 0),
    'TVL (Tech-Vocational)': ((scores.mechanical || 0) * 2) + (scores.pare || 0) + (scores.spatial || 0),
    'Arts & Design': ((scores.spatial || 0) * 2) + (scores.abstract || 0)
  };

  const sortedStrands = Object.entries(strandScores).sort((a, b) => b[1] - a[1]);
  const top3 = sortedStrands.slice(0, 3);

  const recList = document.getElementById('recommendations-list');
  recList.innerHTML = '';

  top3.forEach((strand, idx) => {
    const div = document.createElement('div');
    div.className = 'p-4 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center gap-4';
    div.innerHTML = `
      <div class="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">${idx + 1}</div>
      <div>
        <h4 class="font-bold text-gray-800">${strand[0]}</h4>
        <p class="text-xs text-gray-500">Based on your aptitude profile</p>
      </div>
    `;
    recList.appendChild(div);
  });

  // 3. Graph Logic
  const graphContainer = document.getElementById('graph-container');
  const graphSection = document.getElementById('result-graph');
  const submitBtn = document.getElementById('submit-results-btn');

  graphContainer.innerHTML = '';
  
  categoryOrder.forEach(catKey => {
    const score = scores[catKey] || 0;
    const catName = questionsData[catKey][0].category;
    const percentage = (score / 10) * 100;
    
    // Determine color based on score
    let colorClass = 'bg-gray-400';
    if (score >= 8) colorClass = 'bg-emerald-500';
    else if (score >= 5) colorClass = 'bg-blue-500';
    else colorClass = 'bg-yellow-500';

    const barItem = document.createElement('div');
    barItem.className = 'flex flex-col gap-1';
    barItem.innerHTML = `
      <div class="flex justify-between text-xs font-semibold text-gray-600">
        <span>${catName}</span>
        <span>${score}/10</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
        <div class="${colorClass} h-2.5 rounded-full transition-all duration-1000 ease-out" style="width: 0%" data-width="${percentage}%"></div>
      </div>
    `;
    graphContainer.appendChild(barItem);
  });

  // Animate bars
  setTimeout(() => {
    document.querySelectorAll('[data-width]').forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
  }, 100);

  graphSection.classList.remove('hidden');
  submitBtn.classList.remove('hidden');

  submitBtn.onclick = () => {
    window.open('https://www.youtube.com/watch?v=Zq2mI86u3TE&t=16s', '_blank');
  };
}
