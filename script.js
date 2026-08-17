// Career Quest - simple vanilla JavaScript game portfolio.
// Edit the data in this object to customize the portfolio content.
const portfolio = {
  owner: {
    name: "Your Name",
    intro: "A motivated computer science student who enjoys building useful web apps, learning new technologies, and solving practical problems with clean code.",
    interests: ["Web Development", "Problem Solving", "UI Design", "Databases", "Game Ideas"]
  },
  skills: [
    { name: "Python", level: "Intermediate", percent: 68 },
    { name: "Java", level: "Intermediate", percent: 62 },
    { name: "JavaScript", level: "Intermediate", percent: 66 },
    { name: "HTML/CSS", level: "Advanced", percent: 82 },
    { name: "SQL", level: "Beginner", percent: 45 }
  ],
  projects: [
    {
      title: "Student Result Dashboard",
      description: "A responsive dashboard for viewing student marks, grades, and performance summaries.",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "#"
    },
    {
      title: "Library Management System",
      description: "A beginner-friendly project concept for tracking books, members, and issue-return status.",
      technologies: ["Java", "SQL"],
      link: "#"
    },
    {
      title: "Personal Budget Tracker",
      description: "A simple web app interface that organizes income, expenses, and monthly savings goals.",
      technologies: ["JavaScript", "HTML/CSS"],
      link: "#"
    },
    {
      title: "Portfolio Landing Page",
      description: "A clean portfolio page with project sections, contact links, and smooth navigation.",
      technologies: ["HTML", "CSS"],
      link: "#"
    }
  ],
  education: [
    {
      date: "2023 - Present",
      title: "Bachelor of Computer Applications",
      detail: "Currently studying programming, database systems, web development, and software engineering fundamentals."
    },
    {
      date: "2021 - 2023",
      title: "Higher Secondary Education",
      detail: "Completed foundational studies with focus on mathematics, computer science, and communication skills."
    },
    {
      date: "2021",
      title: "Secondary School Certificate",
      detail: "Built discipline, teamwork, and interest in technology through school-level activities."
    }
  ],
  achievements: [
    {
      title: "Web Design Certificate",
      detail: "Completed a certificate program covering HTML, CSS, responsive design, and website structure."
    },
    {
      title: "Coding Competition Participant",
      detail: "Participated in college-level coding challenges to improve logic-building and debugging skills."
    },
    {
      title: "Mini Project Showcase",
      detail: "Presented a semester project with clear documentation and a working demo."
    },
    {
      title: "Team Leadership Award",
      detail: "Recognized for coordinating a small student team during an academic activity."
    }
  ],
  contact: {
    email: "your.email@example.com",
    linkedin: "https://linkedin.com/in/your-profile",
    github: "https://github.com/your-username",
    portfolio: "https://your-portfolio-link.com"
  }
};

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startScreen = document.getElementById("startScreen");
const startButton = document.getElementById("startButton");
const promptBox = document.getElementById("interactionPrompt");
const toast = document.getElementById("toast");
const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const closeModalButton = document.getElementById("closeModal");
const xpText = document.getElementById("xpText");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const CANVAS_WIDTH = canvas.width;
const CANVAS_HEIGHT = canvas.height;
const WORLD_WIDTH = 1280;
const WORLD_HEIGHT = 832;
const AREA_XP = 20;
const COLLECTIBLE_XP = 10;
const QUIZ_XP = 15;

let gameStarted = false;
let modalOpen = false;
let lastTime = 0;
let xp = 0;
let nearestArea = null;
let toastTimer = null;

const keys = {};
const discoveredAreas = new Set();
const answeredQuizQuestions = new Set();

const camera = { x: 0, y: 0 };
const player = {
  x: 118,
  y: 700,
  w: 28,
  h: 34,
  speed: 185,
  direction: "down"
};

// Rectangles are used for walls, buildings, trees, and rocks.
const walls = [
  { x: 0, y: 0, w: WORLD_WIDTH, h: 32 },
  { x: 0, y: WORLD_HEIGHT - 32, w: WORLD_WIDTH, h: 32 },
  { x: 0, y: 0, w: 32, h: WORLD_HEIGHT },
  { x: WORLD_WIDTH - 32, y: 0, w: 32, h: WORLD_HEIGHT },
  { x: 260, y: 92, w: 80, h: 82 },
  { x: 370, y: 118, w: 64, h: 64 },
  { x: 790, y: 88, w: 90, h: 86 },
  { x: 932, y: 126, w: 64, h: 64 },
  { x: 110, y: 290, w: 70, h: 70 },
  { x: 1030, y: 310, w: 78, h: 78 },
  { x: 590, y: 330, w: 110, h: 74 },
  { x: 456, y: 575, w: 76, h: 76 },
  { x: 858, y: 612, w: 86, h: 80 }
];

const areas = [
  {
    id: "about",
    title: "About Me",
    symbol: "🏠",
    icon: "Home",
    x: 95,
    y: 105,
    w: 132,
    h: 108,
    color: "#38bdf8",
    door: { x: 146, y: 188, w: 34, h: 25 }
  },
  {
    id: "skills",
    title: "Skills",
    symbol: "🧠",
    icon: "Brain",
    x: 510,
    y: 72,
    w: 142,
    h: 114,
    color: "#4ade80",
    door: { x: 563, y: 160, w: 36, h: 28 }
  },
  {
    id: "projects",
    title: "Projects",
    symbol: "💻",
    icon: "Code",
    x: 985,
    y: 92,
    w: 150,
    h: 116,
    color: "#a78bfa",
    door: { x: 1042, y: 182, w: 36, h: 28 }
  },
  {
    id: "education",
    title: "Education",
    symbol: "🎓",
    icon: "Grad",
    x: 226,
    y: 520,
    w: 150,
    h: 116,
    color: "#facc15",
    door: { x: 283, y: 610, w: 36, h: 28 }
  },
  {
    id: "achievements",
    title: "Achievements",
    symbol: "🏆",
    icon: "Award",
    x: 667,
    y: 530,
    w: 160,
    h: 118,
    color: "#fb7185",
    door: { x: 729, y: 622, w: 36, h: 28 }
  },
  {
    id: "contact",
    title: "Contact Door",
    symbol: "@",
    icon: "Exit",
    x: 1110,
    y: 620,
    w: 92,
    h: 138,
    color: "#22d3ee",
    door: { x: 1129, y: 694, w: 54, h: 64 }
  }
];

const solidObjects = areas.map((area) => ({ x: area.x, y: area.y, w: area.w, h: area.h })).concat(walls);

const collectibles = [
  { id: "star-1", name: "Focus Gem", x: 420, y: 262, r: 12, collected: false, color: "#facc15" },
  { id: "star-2", name: "Debug Crystal", x: 886, y: 448, r: 12, collected: false, color: "#38bdf8" },
  { id: "star-3", name: "Learning Orb", x: 170, y: 690, r: 12, collected: false, color: "#4ade80" }
];

const quizQuestions = [
  {
    id: "q1",
    question: "Which language adds interaction to a webpage?",
    options: ["HTML", "JavaScript", "SQL"],
    answer: "JavaScript"
  },
  {
    id: "q2",
    question: "Which skill is commonly used to query databases?",
    options: ["SQL", "CSS", "HTML"],
    answer: "SQL"
  }
];

startButton.addEventListener("click", () => {
  gameStarted = true;
  startScreen.classList.add("hidden");
  showToast("Journey started. Explore the portfolio map!");
});

closeModalButton.addEventListener("click", closeModal);

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  keys[key] = true;

  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
    event.preventDefault();
  }

  if (key === "escape") {
    closeModal();
  }

  if (key === "e" && nearestArea && !modalOpen && gameStarted) {
    openArea(nearestArea);
  }
});

window.addEventListener("keyup", (event) => {
  keys[event.key.toLowerCase()] = false;
});

// Major game loop: move player, check interactions, then draw the world.
function gameLoop(timestamp) {
  const delta = Math.min((timestamp - lastTime) / 1000 || 0, 0.033);
  lastTime = timestamp;

  if (gameStarted && !modalOpen) {
    updatePlayer(delta);
    checkCollectibles();
  }

  updateCamera();
  nearestArea = findNearestArea();
  promptBox.classList.toggle("show", Boolean(nearestArea && !modalOpen && gameStarted));
  drawWorld(timestamp);
  requestAnimationFrame(gameLoop);
}

function updatePlayer(delta) {
  let dx = 0;
  let dy = 0;

  if (keys.w || keys.arrowup) dy -= 1;
  if (keys.s || keys.arrowdown) dy += 1;
  if (keys.a || keys.arrowleft) dx -= 1;
  if (keys.d || keys.arrowright) dx += 1;

  if (dx !== 0 || dy !== 0) {
    const length = Math.hypot(dx, dy);
    dx /= length;
    dy /= length;

    if (Math.abs(dx) > Math.abs(dy)) {
      player.direction = dx > 0 ? "right" : "left";
    } else {
      player.direction = dy > 0 ? "down" : "up";
    }
  }

  movePlayer(dx * player.speed * delta, dy * player.speed * delta);
}

function movePlayer(moveX, moveY) {
  const nextX = { ...player, x: player.x + moveX };
  if (!isColliding(nextX)) {
    player.x += moveX;
  }

  const nextY = { ...player, y: player.y + moveY };
  if (!isColliding(nextY)) {
    player.y += moveY;
  }
}

function isColliding(rect) {
  return solidObjects.some((wall) => rectanglesOverlap(rect, wall));
}

function rectanglesOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function updateCamera() {
  camera.x = clamp(player.x + player.w / 2 - CANVAS_WIDTH / 2, 0, WORLD_WIDTH - CANVAS_WIDTH);
  camera.y = clamp(player.y + player.h / 2 - CANVAS_HEIGHT / 2, 0, WORLD_HEIGHT - CANVAS_HEIGHT);
}

function findNearestArea() {
  const playerCenter = getCenter(player);
  let closest = null;
  let closestDistance = Infinity;

  areas.forEach((area) => {
    const areaCenter = getCenter(area);
    const distance = Math.hypot(playerCenter.x - areaCenter.x, playerCenter.y - areaCenter.y);
    const nearDoor = area.door && distanceToRect(playerCenter, area.door) < 74;
    const nearBuilding = distance < 128;

    if ((nearDoor || nearBuilding) && distance < closestDistance) {
      closest = area;
      closestDistance = distance;
    }
  });

  return closest;
}

function distanceToRect(point, rect) {
  const closestX = clamp(point.x, rect.x, rect.x + rect.w);
  const closestY = clamp(point.y, rect.y, rect.y + rect.h);
  return Math.hypot(point.x - closestX, point.y - closestY);
}

function getCenter(rect) {
  return { x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 };
}

function checkCollectibles() {
  const playerCenter = getCenter(player);

  collectibles.forEach((item) => {
    if (!item.collected && Math.hypot(playerCenter.x - item.x, playerCenter.y - item.y) < item.r + 24) {
      item.collected = true;
      addXP(COLLECTIBLE_XP);
      showToast(`${item.name} collected! +${COLLECTIBLE_XP} XP`);
    }
  });
}

function openArea(area) {
  modalOpen = true;
  modalOverlay.classList.add("show");
  modalOverlay.setAttribute("aria-hidden", "false");

  if (!discoveredAreas.has(area.id)) {
    discoveredAreas.add(area.id);
    addXP(AREA_XP);

    if (area.id === "achievements") {
      showToast(`Achievement Unlocked: ${area.title}! +${AREA_XP} XP`);
    } else {
      showToast(`${area.title} discovered! +${AREA_XP} XP`);
    }
  }

  modalContent.innerHTML = buildModalContent(area.id);
  attachModalEvents(area.id);
  updateHUD();
}

function closeModal() {
  if (!modalOpen) return;
  modalOpen = false;
  modalOverlay.classList.remove("show");
  modalOverlay.setAttribute("aria-hidden", "true");
}

function addXP(amount) {
  xp += amount;
  updateHUD();
}

function updateHUD() {
  xpText.textContent = xp;
  progressText.textContent = `${discoveredAreas.size}/${areas.length}`;
  progressFill.style.width = `${(discoveredAreas.size / areas.length) * 100}%`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

function buildModalContent(areaId) {
  const builders = {
    about: buildAboutContent,
    skills: buildSkillsContent,
    projects: buildProjectsContent,
    education: buildEducationContent,
    achievements: buildAchievementsContent,
    contact: buildContactContent
  };

  return builders[areaId]();
}

function buildAboutContent() {
  return `
    <div class="modal-body">
      <p class="small-label">Home Base</p>
      <h2 id="modalTitle">🏠 About Me</h2>
      <div class="modal-grid">
        <div class="profile-placeholder">Profile Image<br>Placeholder</div>
        <div>
          <h3>${portfolio.owner.name}</h3>
          <p>${portfolio.owner.intro}</p>
          <h3>Interests</h3>
          <ul class="tag-list">
            ${portfolio.owner.interests.map((interest) => `<li>${interest}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function buildSkillsContent() {
  return `
    <div class="modal-body">
      <p class="small-label">Skill Forge</p>
      <h2 id="modalTitle">🧠 Skills</h2>
      <p>Current technical skills with simple beginner, intermediate, and advanced indicators.</p>
      <div>
        ${portfolio.skills.map((skill) => `
          <div class="skill-row">
            <div class="skill-name">${skill.name}</div>
            <div class="skill-level-track"><div class="skill-level-fill" style="width:${skill.percent}%"></div></div>
            <div class="skill-label">${skill.level}</div>
          </div>
        `).join("")}
      </div>
      ${buildQuizContent()}
    </div>
  `;
}

function buildQuizContent() {
  const allAnswered = quizQuestions.every((question) => answeredQuizQuestions.has(question.id));

  if (allAnswered) {
    return `
      <div class="quiz-box">
        <h3>Mini Quiz Completed</h3>
        <p>You have already earned the available quiz XP. Great job exploring the Skills section.</p>
      </div>
    `;
  }

  return `
    <div class="quiz-box">
      <h3>Mini Quiz</h3>
      <p>Answer these quick questions after exploring the Skills section. Correct answers give +${QUIZ_XP} XP.</p>
      ${quizQuestions.map((question) => `
        <div class="quiz-question" data-question-id="${question.id}">
          <p><strong>${question.question}</strong></p>
          <div class="quiz-options">
            ${question.options.map((option) => `
              <button class="quiz-option" data-answer="${option}" ${answeredQuizQuestions.has(question.id) ? "disabled" : ""}>${option}</button>
            `).join("")}
          </div>
        </div>
      `).join("")}
      <div id="quizFeedback" class="quiz-feedback"></div>
    </div>
  `;
}

function buildProjectsContent() {
  return `
    <div class="modal-body">
      <p class="small-label">Project Lab</p>
      <h2 id="modalTitle">💻 Projects</h2>
      <p>Sample projects are listed with placeholder links so real project URLs can be added later.</p>
      <div class="project-list">
        ${portfolio.projects.map((project) => `
          <article class="project-item">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <ul class="tech-list">
              ${project.technologies.map((tech) => `<li>${tech}</li>`).join("")}
            </ul>
            <a class="project-link" href="${project.link}" target="_blank" rel="noopener">View Project</a>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function buildEducationContent() {
  return `
    <div class="modal-body">
      <p class="small-label">Academy Path</p>
      <h2 id="modalTitle">🎓 Education</h2>
      <div class="timeline">
        ${portfolio.education.map((item) => `
          <article class="timeline-item">
            <div class="timeline-date">${item.date}</div>
            <h3>${item.title}</h3>
            <p>${item.detail}</p>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function buildAchievementsContent() {
  return `
    <div class="modal-body">
      <p class="small-label">Achievement Hall</p>
      <h2 id="modalTitle">🏆 Achievements</h2>
      <p>Each item appears with an Achievement Unlocked style animation.</p>
      <div class="project-list">
        ${portfolio.achievements.map((item) => `
          <article class="achievement-item">
            <h3>Achievement Unlocked: ${item.title}</h3>
            <p>${item.detail}</p>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function buildContactContent() {
  const completed = discoveredAreas.size === areas.length;
  const discoveredList = areas
    .filter((area) => discoveredAreas.has(area.id))
    .map((area) => `<li>${area.symbol} ${area.title}</li>`)
    .join("");

  return `
    <div class="modal-body">
      <p class="small-label">Final Door</p>
      <h2 id="modalTitle">Contact</h2>
      <p>Use these placeholders for email and professional profile links.</p>
      <ul class="contact-list">
        <li><strong>Email:</strong> <a href="mailto:${portfolio.contact.email}">${portfolio.contact.email}</a></li>
        <li><strong>LinkedIn:</strong> <a href="${portfolio.contact.linkedin}" target="_blank" rel="noopener">${portfolio.contact.linkedin}</a></li>
        <li><strong>GitHub:</strong> <a href="${portfolio.contact.github}" target="_blank" rel="noopener">${portfolio.contact.github}</a></li>
        <li><strong>Portfolio:</strong> <a href="${portfolio.contact.portfolio}" target="_blank" rel="noopener">${portfolio.contact.portfolio}</a></li>
      </ul>
      ${completed ? `
        <div class="completion-box">
          <h3>Career Quest Completed!</h3>
          <p>You discovered ${discoveredAreas.size} out of ${areas.length} portfolio sections.</p>
          <p><strong>Final XP:</strong> ${xp}</p>
          <h3>Discovered Sections</h3>
          <ul>${discoveredList}</ul>
        </div>
      ` : `
        <div class="completion-box">
          <h3>Keep Exploring</h3>
          <p>You have discovered ${discoveredAreas.size} out of ${areas.length} sections. Visit every area to complete Career Quest.</p>
        </div>
      `}
    </div>
  `;
}

function attachModalEvents(areaId) {
  if (areaId !== "skills") return;

  const feedback = document.getElementById("quizFeedback");
  document.querySelectorAll(".quiz-option").forEach((button) => {
    button.addEventListener("click", () => {
      const questionBox = button.closest(".quiz-question");
      const questionId = questionBox.dataset.questionId;
      const question = quizQuestions.find((item) => item.id === questionId);

      if (!question || answeredQuizQuestions.has(questionId)) return;

      if (button.dataset.answer === question.answer) {
        answeredQuizQuestions.add(questionId);
        button.classList.add("correct");
        addXP(QUIZ_XP);
        feedback.textContent = `Correct! +${QUIZ_XP} XP`;
        showToast(`Quiz answer correct! +${QUIZ_XP} XP`);
        questionBox.querySelectorAll(".quiz-option").forEach((option) => {
          option.disabled = true;
        });
      } else {
        button.classList.add("wrong");
        feedback.textContent = "Not quite. Try another option.";
      }
    });
  });
}

function drawWorld(timestamp) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.save();
  ctx.translate(-camera.x, -camera.y);

  drawGround();
  drawPaths();
  drawDecorations(timestamp);
  areas.forEach(drawArea);
  drawCollectibles(timestamp);
  drawPlayer(timestamp);

  ctx.restore();
  drawVignette();
}

function drawGround() {
  ctx.fillStyle = "#12233a";
  ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  ctx.strokeStyle = "rgba(255,255,255,0.035)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= WORLD_WIDTH; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, WORLD_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= WORLD_HEIGHT; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(WORLD_WIDTH, y);
    ctx.stroke();
  }
}

function drawPaths() {
  ctx.fillStyle = "#26324a";
  ctx.fillRect(96, 685, 1090, 50);
  ctx.fillRect(160, 180, 46, 555);
  ctx.fillRect(580, 160, 46, 575);
  ctx.fillRect(1055, 190, 46, 545);
  ctx.fillRect(160, 180, 942, 46);
  ctx.fillRect(160, 590, 942, 46);

  ctx.strokeStyle = "rgba(74,222,128,0.15)";
  ctx.lineWidth = 2;
  ctx.strokeRect(96, 685, 1090, 50);
}

function drawDecorations(timestamp) {
  drawPond(590, 330, 110, 74, timestamp);

  walls.slice(4).forEach((wall, index) => {
    if (index === 6) return;
    if (wall.w > 85 || wall.h > 85) {
      drawTree(wall.x, wall.y, wall.w, wall.h);
    } else {
      drawRock(wall.x, wall.y, wall.w, wall.h);
    }
  });
}

function drawPond(x, y, w, h, timestamp) {
  ctx.fillStyle = "#0e7490";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(125, 211, 252, 0.28)";
  const wave = Math.sin(timestamp / 350) * 8;
  ctx.fillRect(x + 14 + wave, y + 18, 52, 6);
  ctx.fillRect(x + 42 - wave, y + 44, 42, 6);
}

function drawTree(x, y, w, h) {
  ctx.fillStyle = "#3f2f1c";
  ctx.fillRect(x + w * 0.42, y + h * 0.52, w * 0.16, h * 0.38);
  ctx.fillStyle = "#14532d";
  ctx.fillRect(x + w * 0.12, y + h * 0.16, w * 0.76, h * 0.48);
  ctx.fillStyle = "#16a34a";
  ctx.fillRect(x + w * 0.24, y, w * 0.52, h * 0.34);
}

function drawRock(x, y, w, h) {
  ctx.fillStyle = "#64748b";
  ctx.fillRect(x + 8, y + 14, w - 16, h - 24);
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(x + 18, y + 22, w * 0.32, h * 0.18);
}

function drawArea(area) {
  const discovered = discoveredAreas.has(area.id);
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillRect(area.x + 8, area.y + 10, area.w, area.h);

  ctx.fillStyle = "#101827";
  ctx.fillRect(area.x, area.y + 26, area.w, area.h - 26);
  ctx.fillStyle = area.color;
  ctx.fillRect(area.x + 8, area.y, area.w - 16, 34);
  ctx.fillStyle = shadeColor(area.color, -28);
  ctx.fillRect(area.x + 18, area.y - 16, area.w - 36, 22);

  ctx.fillStyle = discovered ? "#4ade80" : "#e2e8f0";
  ctx.fillRect(area.door.x, area.door.y, area.door.w, area.door.h);
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.fillRect(area.x + 18, area.y + 50, 24, 22);
  ctx.fillRect(area.x + area.w - 42, area.y + 50, 24, 22);

  ctx.font = "700 15px monospace";
  ctx.textAlign = "center";
  ctx.fillStyle = "#f8fafc";
  ctx.fillText(`${area.symbol} ${area.title}`, area.x + area.w / 2, area.y + area.h + 20);

  ctx.font = "700 12px monospace";
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.fillText(area.icon, area.x + area.w / 2, area.y + 24);
}

function drawCollectibles(timestamp) {
  collectibles.forEach((item) => {
    if (item.collected) return;

    const bounce = Math.sin(timestamp / 250 + item.x) * 5;
    ctx.save();
    ctx.translate(item.x, item.y + bounce);
    ctx.rotate(timestamp / 700);
    ctx.fillStyle = item.color;
    ctx.fillRect(-item.r / 2, -item.r / 2, item.r, item.r);
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.strokeRect(-item.r / 2, -item.r / 2, item.r, item.r);
    ctx.restore();
  });
}

function drawPlayer(timestamp) {
  const bob = Math.sin(timestamp / 130) * (isMoving() ? 2 : 0);
  const x = player.x;
  const y = player.y + bob;

  ctx.fillStyle = "rgba(0,0,0,0.32)";
  ctx.fillRect(x - 3, y + player.h - 3, player.w + 6, 8);

  ctx.fillStyle = "#1d4ed8";
  ctx.fillRect(x + 5, y + 14, player.w - 10, 18);
  ctx.fillStyle = "#f8c291";
  ctx.fillRect(x + 6, y, player.w - 12, 16);
  ctx.fillStyle = "#111827";
  ctx.fillRect(x + 5, y - 4, player.w - 10, 8);
  ctx.fillStyle = "#f8fafc";

  if (player.direction === "left") {
    ctx.fillRect(x + 8, y + 6, 4, 4);
  } else if (player.direction === "right") {
    ctx.fillRect(x + player.w - 12, y + 6, 4, 4);
  } else {
    ctx.fillRect(x + 9, y + 6, 4, 4);
    ctx.fillRect(x + player.w - 13, y + 6, 4, 4);
  }
}

function drawVignette() {
  const gradient = ctx.createRadialGradient(
    CANVAS_WIDTH / 2,
    CANVAS_HEIGHT / 2,
    120,
    CANVAS_WIDTH / 2,
    CANVAS_HEIGHT / 2,
    CANVAS_WIDTH / 1.08
  );
  gradient.addColorStop(0, "rgba(0,0,0,0)");
  gradient.addColorStop(1, "rgba(0,0,0,0.38)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
}

function isMoving() {
  return keys.w || keys.a || keys.s || keys.d || keys.arrowup || keys.arrowdown || keys.arrowleft || keys.arrowright;
}

function shadeColor(hex, percent) {
  const number = parseInt(hex.replace("#", ""), 16);
  const amount = Math.round(2.55 * percent);
  const red = clamp((number >> 16) + amount, 0, 255);
  const green = clamp(((number >> 8) & 0x00ff) + amount, 0, 255);
  const blue = clamp((number & 0x0000ff) + amount, 0, 255);
  return `#${(0x1000000 + red * 0x10000 + green * 0x100 + blue).toString(16).slice(1)}`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

updateHUD();
requestAnimationFrame(gameLoop);