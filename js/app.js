/* JS APP LOGIC: SELECT-SWITCH STUDIO */

// STATE MANAGEMENT
let currentSlideIndex = 0;
let progress = 0;
let quizScore = 0;
let currentQuestion = 0;
let quizCompleted = false;
let slides = [];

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
  
  // Cache all slides globally (Headers and Blocks)
  slides = Array.from(document.querySelectorAll('.lesson-header, .block'));
  
  goToSlide(0);
  console.log("Course Started. Total Slides:", slides.length);
}

function goHome() {
  mainApp.classList.add('hidden');
  coverPage.classList.remove('hidden');
}

// SIDEBAR TOGGLE
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const playerControls = document.querySelector('.player-controls');
  sidebar.classList.toggle('collapsed');
  
  if (sidebar.classList.contains('collapsed')) {
    playerControls.style.left = '0';
  } else {
    playerControls.style.left = 'var(--sidebar-w)';
  }
}

// SLIDE PLAYER NAVIGATION
function goToSlide(index) {
  if (index < 0 || index >= slides.length) return;
  
  currentSlideIndex = index;
  
  // Hide all slides
  slides.forEach(slide => {
    slide.classList.remove('active-slide');
  });
  
  // Show target slide
  slides[currentSlideIndex].classList.add('active-slide');
  
  // Reset scroll pos
  lessonContent.scrollTop = 0;
  
  // Reset MoA if leaving/entering
  resetMoAIfNecessary(index);
  
  updatePlayerControls();
  updateProgress();
  updateSidebarMenu();
}

let moaInterval = null;

function resetMoAIfNecessary(index) {
  const moaBlock = document.querySelector('.block-moa');
  if (!moaBlock) return;
  
  const slide = slides[index];
  if (slide === moaBlock) {
    // START AUTOMATED SEQUENCE
    startMoASequence(moaBlock);
  } else {
    // STOP AND RESET
    if (moaInterval) {
      clearInterval(moaInterval);
      moaInterval = null;
    }
  }
}

function startMoASequence(container) {
  let step = 1;
  activateMoAStep(step);
  
  if (moaInterval) clearInterval(moaInterval);
  moaInterval = setInterval(() => {
    step++;
    if (step > 3) {
      clearInterval(moaInterval);
      moaInterval = null;
    } else {
      activateMoAStep(step);
    }
  }, 3500); // 3.5s per step for "Premium Liquid" feel
}

function nextSlide() {
  if (currentSlideIndex < slides.length - 1) {
    goToSlide(currentSlideIndex + 1);
  }
}

function prevSlide() {
  if (currentSlideIndex > 0) {
    goToSlide(currentSlideIndex - 1);
  }
}

// CONTROL BAR ACTIONS
function updatePlayerControls() {
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const counter = document.getElementById('slide-counter');
  
  if(btnPrev && btnNext && counter) {
    btnPrev.disabled = (currentSlideIndex === 0);
    
    if (currentSlideIndex === slides.length - 1) {
      btnNext.querySelector('span').innerText = "Complete";
      btnNext.classList.add('btn-complete');
    } else {
      btnNext.querySelector('span').innerText = "Next";
      btnNext.classList.remove('btn-complete');
    }
    
    counter.innerText = `${currentSlideIndex + 1} / ${slides.length}`;
  }
}

// PROGRESS TRACKING
function updateProgress() {
  progress = Math.round(((currentSlideIndex + 1) / slides.length) * 100);
  
  if (progressFill) progressFill.style.width = `${progress}%`;
  if (progressPct) progressPct.innerText = `${progress}%`;
  
  if (progress === 100) {
    const status = document.getElementById('lesson-status');
    const check = document.getElementById('lesson-check');
    if (status) status.innerText = "Complete";
    if (check) check.classList.add('visible');
  }
}

// UPDATE SIDEBAR 
function updateSidebarMenu() {
  const tocItems = document.querySelectorAll('.toc-item');
  tocItems.forEach((item, idx) => {
    if (idx === currentSlideIndex) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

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
  if (!isActive) item.classList.add('active');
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
    options.forEach(opt => {
      if (opt.getAttribute('onclick').includes('true')) opt.classList.add('correct');
    });
  }

  feedback.classList.remove('hidden');
  const dot = document.getElementById(`qdot-${questionIndex}`);
  if (dot) dot.classList.add('done');
}

function goNextQ(currentIndex) {
  const currentQ = document.getElementById(`q-${currentIndex}`);
  const nextQ = document.getElementById(`q-${currentIndex + 1}`);
  const dot = document.getElementById(`qdot-${currentIndex + 1}`);
  const counter = document.getElementById('quiz-counter');

  if (currentQ) currentQ.classList.remove('active');
  if (nextQ) nextQ.classList.add('active');
  if (dot) dot.classList.add('active');
  if (counter) counter.innerText = `Question ${currentIndex + 2} of 3`;
}

function completeQuiz() {
  const currentQ = document.getElementById(`q-2`);
  const completeScreen = document.getElementById('quiz-complete');
  if (currentQ) currentQ.classList.remove('active');
  if (completeScreen) {
    completeScreen.classList.remove('hidden');
    const scoreEl = completeScreen.querySelector('.quiz-score');
    if (scoreEl) scoreEl.innerText = `${quizScore}/3 Correct`;
  }
}

// DECISION LOGIC
function makeDecision(btn, isCorrect) {
  const feedback = document.getElementById('decision-feedback');
  if (feedback) feedback.classList.remove('hidden');
  
  if (isCorrect) {
    btn.classList.add('correct');
    if (feedback) feedback.innerHTML = `<div class="decision-success">
      <strong>Correct Decision.</strong> Switching to RINVOQ targets clinical remission for patients like Elena who have hit a plateau on their first TNFi.
    </div>`;
  } else {
    btn.classList.add('incorrect');
    if (feedback) feedback.innerHTML = `<div class="decision-error">
      <strong>Clinical Reconsideration:</strong> Maintaining current therapy when a plateau has been reached may prolong patient suffering. Head-to-Head data suggests switching to RINVOQ offers superior outcomes.
    </div>`;
  }
}

// MOA INTERACTIVITY
function activateMoAStep(step) {
  const container = document.querySelector('.block-moa');
  if (!container) return;
  
  container.setAttribute('data-active-step', step);
  
  // Highlight sidebar steps
  const steps = container.querySelectorAll('.moa-step');
  steps.forEach(s => {
    s.classList.remove('active');
    if (parseInt(s.getAttribute('data-step')) === step) s.classList.add('active');
  });
  
  // Activate markers
  const markers = container.querySelectorAll('.moa-marker');
  markers.forEach(m => {
    m.classList.remove('active');
    if (parseInt(m.getAttribute('data-marker')) === step) m.classList.add('active');
  });
}

function activateMarker(index) {
  activateMoAStep(index + 1);
}

// DOWNLOAD PDF HELPER
function downloadPDF() {
  alert("Downloading: RINVOQ RA SELECT-SWITCH CLM Supplement.pdf");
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
window.activateMoAStep = activateMoAStep;
window.downloadPDF = downloadPDF;
window.goToSlide = goToSlide;
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
