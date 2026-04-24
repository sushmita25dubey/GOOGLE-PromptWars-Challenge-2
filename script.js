// --- State Management ---
let currentScore = 15; // Starting score
const elements = {
  navItems: document.querySelectorAll('.nav-item[data-target]'),
  views: document.querySelectorAll('.view-section'),
  pageTitle: document.getElementById('page-title'),
  scoreText: document.getElementById('readiness-score-text'),
  scoreCircle: document.getElementById('readiness-circle'),
  themeBtn: document.getElementById('btn-theme-toggle'),
  translateBtn: document.getElementById('btn-translate'),
  settingsBtn: document.getElementById('open-settings'),
  closeSettingsBtn: document.getElementById('close-settings'),
  settingsModal: document.getElementById('settings-modal'),
  contrastToggle: document.getElementById('toggle-contrast'),
  largeTextToggle: document.getElementById('toggle-largetext')
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  updateScoreUI(currentScore);
  setupNavigation();
  setupSettings();
});

// --- Navigation Logic ---
function setupNavigation() {
  elements.navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update active nav
      elements.navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      // Update active view
      const targetId = item.getAttribute('data-target');
      elements.views.forEach(view => {
        if (view.id === targetId) {
          view.classList.add('active');
        } else {
          view.classList.remove('active');
        }
      });

      // Update title
      elements.pageTitle.innerText = item.querySelector('span').innerText;
    });
  });
}

// --- Readiness Score Logic ---
function updateScoreUI(score) {
  elements.scoreText.innerText = `${score}%`;
  // Conic gradient calculation
  const degree = (score / 100) * 360;
  elements.scoreCircle.style.background = `conic-gradient(var(--primary-color) ${degree}deg, var(--border-color) ${degree}deg)`;
}

function addScore(amount) {
  if (currentScore + amount <= 100) {
    currentScore += amount;
    updateScoreUI(currentScore);
  }
}

// --- Journey Feature Logic ---
const journeyData = {
  'first-time': [
    { title: "Step 1: Check Eligibility", desc: "Ensure you are 18+ and a citizen." },
    { title: "Step 2: Register to Vote", desc: "Fill Form 6 online or offline before the deadline." },
    { title: "Step 3: Verify Details", desc: "Check your name on the electoral roll." },
    { title: "Step 4: Know Your Booth", desc: "Find where you need to go on polling day." }
  ],
  'polling-day': [
    { title: "Step 1: Carry ID", desc: "Take your Voter ID or approved alternative ID." },
    { title: "Step 2: Check-in", desc: "Polling officer will verify your identity." },
    { title: "Step 3: Inking", desc: "Second officer will mark your finger." },
    { title: "Step 4: Cast Vote", desc: "Press the button against your chosen candidate on the EVM." }
  ],
  'registration': [
    { title: "Step 1: Gather Docs", desc: "Get age and address proof ready." },
    { title: "Step 2: Apply", desc: "Submit application via Voter Portal." },
    { title: "Step 3: Track Status", desc: "Use reference ID to track your application." }
  ],
  'education': [
    { title: "Step 1: Learn Systems", desc: "Understand First-Past-The-Post system." },
    { title: "Step 2: Research", desc: "Read manifestos of contesting candidates." },
    { title: "Step 3: EVM Basics", desc: "Learn how the electronic voting machine works." }
  ]
};

function generateJourney(type) {
  const quizSection = document.getElementById('journey-quiz');
  const roadmapSection = document.getElementById('journey-roadmap');
  const roadmapSteps = document.getElementById('roadmap-steps');
  
  quizSection.style.display = 'none';
  roadmapSection.classList.add('visible');
  
  const steps = journeyData[type];
  let html = '';
  steps.forEach((step, index) => {
    html += `
      <div class="roadmap-step">
        <div class="step-number">${index + 1}</div>
        <div class="step-content">
          <h4>${step.title}</h4>
          <p class="text-muted" style="font-size: 0.9rem;">${step.desc}</p>
          <button class="btn btn-outline" style="margin-top: 1rem; padding: 0.4rem 0.8rem; font-size: 0.8rem;" onclick="completeStep(this)">Mark Complete</button>
        </div>
      </div>
    `;
  });
  
  roadmapSteps.innerHTML = html;
  addScore(10); // Reward for starting journey
}

window.completeStep = function(btn) {
  btn.innerText = "Completed ✓";
  btn.classList.remove('btn-outline');
  btn.classList.add('btn-secondary');
  btn.disabled = true;
  addScore(15);
}

window.resetJourney = function() {
  document.getElementById('journey-quiz').style.display = 'block';
  document.getElementById('journey-roadmap').classList.remove('visible');
}

// --- Booth Finder Mock Logic ---
window.simulateMapSearch = function() {
  const mapSim = document.getElementById('map-simulation');
  mapSim.classList.add('visible');
  addScore(10); // Reward for finding booth
  
  // Smooth scroll down to map
  setTimeout(() => {
    mapSim.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
}

// --- Chatbot Logic ---
const botResponses = {
  "default": "I'm a simulated AI assistant for this hackathon. In a real app, I would connect to the Gemini API to answer: '{query}'. Currently, please try clicking the quick prompt buttons!",
  "What documents are required to vote?": "To vote, you primarily need your Voter ID card (EPIC). If you don't have it, you can use alternatives like: Passport, Driving License, PAN Card, or Aadhar Card, provided your name is on the electoral roll.",
  "Can I vote if I am 18 tomorrow?": "You must be 18 years old on the qualifying date (usually January 1st or specific quarterly dates depending on your region) of the year the electoral roll is prepared. If you turn 18 tomorrow, you may need to register for the next cycle.",
  "What happens inside the polling booth?": "First, Polling Officer 1 checks your name and ID. Polling Officer 2 marks your finger with indelible ink and gives you a slip. Polling Officer 3 takes the slip and enables the voting machine. Finally, you go to the voting compartment and press the button on the EVM."
};

window.sendChat = function(text) {
  const input = document.getElementById('chat-input');
  input.value = text;
  handleChatSubmit();
}

window.handleChatSubmit = function() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  
  appendMessage(text, 'user');
  input.value = '';
  
  // Simulate network delay
  setTimeout(() => {
    let response = botResponses[text];
    if (!response) {
      response = botResponses["default"].replace('{query}', text);
    }
    appendMessage(response, 'bot');
    addScore(5); // Small reward for learning
  }, 800);
}

function appendMessage(text, sender) {
  const chatMessages = document.getElementById('chat-messages');
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${sender}`;
  msgDiv.innerText = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// --- Settings & Accessibility Logic ---
function setupSettings() {
  // Theme Toggle
  elements.themeBtn.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', newTheme);
  });

  // Modal Open/Close
  elements.settingsBtn.addEventListener('click', () => elements.settingsModal.classList.add('active'));
  elements.closeSettingsBtn.addEventListener('click', () => elements.settingsModal.classList.remove('active'));
  
  // Close modal on outside click
  elements.settingsModal.addEventListener('click', (e) => {
    if (e.target === elements.settingsModal) {
      elements.settingsModal.classList.remove('active');
    }
  });

  // High Contrast Toggle
  elements.contrastToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
      document.body.setAttribute('data-accessibility', 'high-contrast');
    } else {
      document.body.setAttribute('data-accessibility', 'default');
    }
  });

  // Large Text Toggle
  elements.largeTextToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
      if(document.body.getAttribute('data-accessibility') !== 'high-contrast') {
         document.body.setAttribute('data-accessibility', 'large-text');
      } else {
         // combined state handling could be added here
      }
    } else {
      if(document.body.getAttribute('data-accessibility') === 'large-text') {
         document.body.setAttribute('data-accessibility', 'default');
      }
    }
  });

  // Translate Simulation
  elements.translateBtn.addEventListener('click', () => {
    alert("Google Translate Integration Simulated: The page would now translate into the user's preferred regional language.");
  });
}
