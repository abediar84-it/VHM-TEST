/* JS APP LOGIC: SELECT-SWITCH STUDIO */

// STATE MANAGEMENT
let currentBlock = 0;
let progress = 0;
let quizScore = 0;
let currentQuestion = 0;
let quizCompleted = false;

// DOM ELEMENTS
const coverPage = document.getElementById('cover-page');
const mainApp = document.getElementById('main-app');
const lessonContent = document.getElementById('lesson-content');
const progressFill = document.getElementById('progress-fill');
const progressPct = document.getElementById('progress-pct');

// COURSE NAVIGATION
function startCourse() {
  coverPage.classList.add('hidden');
  mainApp.classList.remove('hidden');
  updateProgress();
  initRevealAnimations();
  console.log("Course Started");
}

function goHome() {
  mainApp.classList.add('hidden');
  coverPage.classList.remove('hidden');
}

// SIDEBAR INTERACTION
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('collapsed');
}

// PROGRESS TRACKING
function updateProgress() {
  const blocks = document.querySelectorAll('.block');
  const scrollPos = lessonContent.scrollTop + lessonContent.clientHeight / 2;
  
  blocks.forEach((block, index) => {
    if (scrollPos >= block.offsetTop) {
      currentBlock = index;
    }
  });

  const totalBlocks = blocks.length;
  progress = Math.round(((currentBlock + 1) / totalBlocks) * 100);
  
  progressFill.style.width = `${progress}%`;
  progressPct.innerText = `${progress}%`;
  
  if (progress === 100) {
    document.getElementById('lesson-status').innerText = "Complete";
    document.getElementById('lesson-check').classList.add('visible');
  }
}

lessonContent.addEventListener('scroll', updateProgress);

// TABS LOGIC
function switchTab(btn, index) {
  const tabsContainer = btn.closest('.block-tabs');
  const buttons = tabsContainer.querySelectorAll('.tab-btn');
  const panels = tabsContainer.querySelectorAll('.tab-panel');

  buttons.forEach(b => b.classList.remove('active'));
  panels.forEach(p => p.classList.remove('active'));

  btn.classList.add('active');
  panels[index].classList.add('active');
}

// FLASHCARD FLIP
function flipCard(card) {
  card.classList.toggle('flipped');
}

// ACCORDION LOGIC
function toggleAccordion(header) {
  const item = header.closest('.accordion-item');
  const allItems = item.parentElement.querySelectorAll('.accordion-item');
  
  const isActive = item.classList.contains('active');
  
  allItems.forEach(i => i.classList.remove('active'));
  
  if (!isActive) {
    item.classList.add('active');
  }
}

// QUIZ LOGIC
function selectAnswer(btn, questionIndex, isCorrect) {
  if (btn.disabled || btn.classList.contains('already-selected')) return;

  const question = document.getElementById(`q-${questionIndex}`);
  const options = question.querySelectorAll('.q-option');
  const feedback = document.getElementById(`fb-${questionIndex}`);

  options.forEach(opt => opt.classList.add('disabled', 'already-selected'));
  
  if (isCorrect) {
    btn.classList.add('correct');
    quizScore++;
  } else {
    btn.classList.add('wrong');
    // Find and highlight correct answer
    options.forEach(opt => {
      if (opt.getAttribute('onclick').includes('true')) {
        opt.classList.add('correct');
      }
    });
  }

  feedback.classList.remove('hidden');
  const dot = document.getElementById(`qdot-${questionIndex}`);
  dot.classList.add('done');
}

function goNextQ(currentIndex) {
  const currentQ = document.getElementById(`q-${currentIndex}`);
  const nextQ = document.getElementById(`q-${currentIndex + 1}`);
  const dot = document.getElementById(`qdot-${currentIndex + 1}`);
  const counter = document.getElementById('quiz-counter');

  currentQ.classList.remove('active');
  nextQ.classList.add('active');
  dot.classList.add('active');
  counter.innerText = `Question ${currentIndex + 2} of 3`;
}

function completeQuiz() {
  const currentQ = document.getElementById(`q-2`);
  const completeScreen = document.getElementById('quiz-complete');
  currentQ.classList.remove('active');
  completeScreen.classList.remove('hidden');
  completeScreen.querySelector('.quiz-score').innerText = `${quizScore}/3 Correct`;
  console.log("Quiz Completed. Score:", quizScore);
}

// DECISION LOGIC
function makeDecision(btn, isCorrect) {
  const feedback = document.getElementById('decision-feedback');
  feedback.classList.remove('hidden');
  
  if (isCorrect) {
    btn.classList.add('correct');
    feedback.innerHTML = `<div class="decision-success">
      <strong>Correct Decision.</strong> Switching to RINVOQ targets clinical remission for patients like Elena who have hit a plateau on their first TNFi.
    </div>`;
  } else {
    btn.classList.add('incorrect');
    feedback.innerHTML = `<div class="decision-error">
      <strong>Clinical Reconsideration:</strong> Maintaining current therapy when a plateau has been reached may prolong patient suffering. Head-to-Head data suggests switching to RINVOQ offers superior outcomes.
    </div>`;
  }
}

// MOA INTERACTIVITY
function activateMarker(index) {
  const infoPanels = document.querySelectorAll('.moa-info');
  const markers = document.querySelectorAll('.moa-marker');

  infoPanels.forEach(p => p.classList.remove('active'));
  markers.forEach(m => m.classList.remove('active'));

  infoPanels[index].classList.add('active');
  markers[index].classList.add('active');
}

// REVEAL ON SCROLL
function initRevealAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Counter animation if it's the durability block
        if (entry.target.id === 'durability') {
          animateDurabilityStats();
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.block, .lesson-header-content').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

function animateDurabilityStats() {
  const stats = [
    { id: 'stat-rinvoq', target: 31.8 },
    { id: 'stat-ada', target: 23.2 }
  ];

  stats.forEach(s => {
    const el = document.getElementById(s.id);
    let count = 0;
    const duration = 2000;
    const interval = 20;
    const step = s.target / (duration / interval);
    
    const timer = setInterval(() => {
      count += step;
      if (count >= s.target) {
        el.innerText = s.target;
        clearInterval(timer);
      } else {
        el.innerText = count.toFixed(1);
      }
    }, interval);
  });
}

// DOWNLOAD PDF HELPER
function downloadPDF() {
  alert("Downloading: RINVOQ RA SELECT-SWITCH CLM Supplement.pdf\n(This is a demonstration; in production, this would trigger an actual file transfer.)");
}

// SCROLL TO HELPERS
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

function scrollToBlock(index) {
  const blocks = document.querySelectorAll('.block');
  if (blocks[index]) {
    blocks[index].scrollIntoView({ behavior: 'smooth' });
  }
}

// EXPORT TO GLOBAL
window.startCourse = startCourse;
window.goHome = goHome;
window.toggleSidebar = toggleSidebar;
window.switchTab = switchTab;
window.flipCard = flipCard;
window.toggleAccordion = toggleAccordion;
window.selectAnswer = selectAnswer;
window.goNextQ = goNextQ;
window.completeQuiz = completeQuiz;
window.makeDecision = makeDecision;
window.activateMarker = activateMarker;
window.downloadPDF = downloadPDF;
window.scrollToSection = scrollToSection;
window.scrollToBlock = scrollToBlock;
