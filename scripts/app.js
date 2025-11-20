// Fetch stacks from JSON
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

// Create a card for each stack
function createCard(stack) {
  const card = document.createElement('div');
  card.className = 'stack-card reveal';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.style.cursor = 'pointer';

  // Create card HTML
  card.innerHTML = `
    <div class="stack-card-image" style="background-image: url('${stack.image}')">
      <div class="stack-card-overlay">
        <span class="stack-logo">${stack.logo}</span>
      </div>
    </div>
    <div class="stack-card-content">
      <h3>${stack.name}</h3>
      <p class="stack-tagline">${stack.tagline}</p>
      <div class="stack-meta">
        <span class="difficulty-badge ${stack.difficulty.toLowerCase()}">${stack.difficulty}</span>
        <span class="time-badge">⏱️ ${stack.timeToLearn}</span>
      </div>
      <div class="stack-tech">
        ${stack.technologies.slice(0, 4).map(tech => 
          `<span class="tech-pill">${tech}</span>`
        ).join('')}
      </div>
    </div>
  `;

  // Click handler to navigate to details page
  const navigateToDetails = () => {
    window.location.href = `stack-details.html?id=${stack.id}`;
  };

  card.addEventListener('click', navigateToDetails);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      navigateToDetails();
    }
  });

  return card;
}

// Render all stack cards
async function renderStacks() {
  const grid = document.getElementById('stack-grid');
  if (!grid) return;

  const stacks = await fetchStacks();
  
  if (stacks.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #cfd9da;">No stacks available.</p>';
    return;
  }

  stacks.forEach((stack) => {
    grid.appendChild(createCard(stack));
  });

  // Trigger reveal animation
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 100);
    });
  }, 100);
}

// Initialize
renderStacks();