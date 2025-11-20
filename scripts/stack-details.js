// Get stack ID from URL
function getStackId() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

// Fetch all stacks
async function fetchStacks() {
  try {
    const response = await fetch('../data/stack.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Failed to load stack.json: ${response.status}`);
    const stacksFromJson = await response.json();
    return Array.isArray(stacksFromJson) ? stacksFromJson : [];
  } catch (error) {
    console.error('Error loading stacks:', error);
    return [];
  }
}

// Find stack by ID
async function getStackById(id) {
  const stacks = await fetchStacks();
  return stacks.find(stack => stack.id === id);
}

// Populate hero section
function populateHero(stack) {
  document.getElementById('stack-logo').textContent = stack.logo;
  document.getElementById('stack-name').textContent = stack.name;
  document.getElementById('stack-tagline').textContent = stack.tagline;
  document.getElementById('stack-description').textContent = stack.description;
  document.getElementById('difficulty').textContent = stack.difficulty;
  document.getElementById('time-to-learn').textContent = stack.timeToLearn;
  document.getElementById('languages').textContent = stack.languages.join(', ');
  document.title = `${stack.name} • Stackipedia`;
}

// Populate overview section
function populateOverview(stack) {
  // Technologies
  const techContainer = document.getElementById('technologies');
  techContainer.innerHTML = stack.technologies.map(tech => 
    `<span class="tech-pill-large">${tech}</span>`
  ).join('');

  // Careers
  const careersContainer = document.getElementById('careers');
  careersContainer.innerHTML = stack.careers.map(career => 
    `<span class="career-badge">${career}</span>`
  ).join('');

  // Prerequisites
  const prereqList = document.getElementById('prerequisites');
  prereqList.innerHTML = stack.prerequisites.map(prereq => 
    `<li>${prereq}</li>`
  ).join('');
}

// Populate setup section
function populateSetup(stack) {
  // Setup steps
  const stepsList = document.getElementById('setup-steps');
  stepsList.innerHTML = stack.setup.steps.map(step => 
    `<li>${step}</li>`
  ).join('');

  // Commands
  const commandsContainer = document.getElementById('commands');
  commandsContainer.innerHTML = stack.setup.commands.map(cmd => 
    `<div class="command-box">
      <code>${cmd}</code>
      <button class="copy-btn" onclick="copyToClipboard('${cmd.replace(/'/g, "\\'")}')">📋</button>
    </div>`
  ).join('');
}

// Copy to clipboard function
window.copyToClipboard = function(text) {
  navigator.clipboard.writeText(text).then(() => {
    // Simple feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = '✓';
    setTimeout(() => btn.textContent = originalText, 1000);
  });
};

// Populate roadmap
function populateRoadmap(stack) {
  const roadmapContainer = document.getElementById('roadmap-steps');
  roadmapContainer.innerHTML = stack.roadmap.map((step, index) => 
    `<div class="roadmap-step">
      <div class="step-number">${index + 1}</div>
      <div class="step-content">${step}</div>
    </div>`
  ).join('');
}

// Populate resources
function populateResources(stack) {
  const resources = stack.resources;

  // Documentation
  const docsContainer = document.getElementById('documentation');
  docsContainer.innerHTML = resources.documentation.map(doc => 
    `<a href="${doc.url}" target="_blank" class="resource-link">
      <span>📄 ${doc.name}</span>
      <span class="arrow">→</span>
    </a>`
  ).join('');

  // Tutorials
  const tutorialsContainer = document.getElementById('tutorials');
  tutorialsContainer.innerHTML = resources.tutorials.map(tutorial => 
    `<a href="${tutorial.url}" target="_blank" class="resource-link">
      <span>🎬 ${tutorial.name}</span>
      <span class="arrow">→</span>
    </a>`
  ).join('');

  // GitHub repos
  const reposContainer = document.getElementById('github-repos');
  reposContainer.innerHTML = resources.githubRepos.map(repo => 
    `<a href="${repo.url}" target="_blank" class="resource-link">
      <span>⭐ ${repo.name}</span>
      <span class="arrow">→</span>
    </a>`
  ).join('');

  // Certifications
  const certsContainer = document.getElementById('certifications');
  certsContainer.innerHTML = resources.certifications.map(cert => 
    `<div class="cert-item">
      <div class="cert-name">🏆 ${cert.name}</div>
      <div class="cert-provider">${cert.provider}</div>
    </div>`
  ).join('');

  // Articles
  const articlesContainer = document.getElementById('articles');
  articlesContainer.innerHTML = resources.articles.map(article => 
    `<a href="${article.url}" target="_blank" class="resource-link">
      <span>📰 ${article.name}</span>
      <span class="arrow">→</span>
    </a>`
  ).join('');
}

// Populate applications
function populateApplications(stack) {
  const appsContainer = document.getElementById('applications-list');
  appsContainer.innerHTML = stack.applications.map(app => 
    `<div class="application-card">${app}</div>`
  ).join('');
}

// Populate pros and cons
function populateProsCons(stack) {
  // Pros
  const prosList = document.getElementById('pros-list');
  prosList.innerHTML = stack.pros.map(pro => 
    `<li>${pro}</li>`
  ).join('');

  // Cons
  const consList = document.getElementById('cons-list');
  consList.innerHTML = stack.cons.map(con => 
    `<li>${con}</li>`
  ).join('');
}

// Main initialization
async function initDetailsPage() {
  const stackId = getStackId();
  
  if (!stackId) {
    document.querySelector('main').innerHTML = `
      <div style="text-align: center; padding: 100px 20px;">
        <h1>Stack not found</h1>
        <p>Please select a stack from the <a href="app.html" style="color: #d7b56d;">stacks page</a>.</p>
      </div>
    `;
    return;
  }

  const stack = await getStackById(stackId);
  
  if (!stack) {
    document.querySelector('main').innerHTML = `
      <div style="text-align: center; padding: 100px 20px;">
        <h1>Stack not found</h1>
        <p>The requested stack does not exist. <a href="app.html" style="color: #d7b56d;">View all stacks</a>.</p>
      </div>
    `;
    return;
  }

  // Populate all sections
  populateHero(stack);
  populateOverview(stack);
  populateSetup(stack);
  populateRoadmap(stack);
  populateResources(stack);
  populateApplications(stack);
  populateProsCons(stack);
}

// Smooth scroll for sidebar links
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

// Initialize page
initDetailsPage();