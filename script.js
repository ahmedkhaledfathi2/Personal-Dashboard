// === Theme Toggle ===
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const savedTheme = localStorage.getItem('dashboard-theme') || 'light';
body.classList.toggle('theme-dark', savedTheme === 'dark');
updateThemeIcon();

themeToggle.addEventListener('click', () => {
  body.classList.toggle('theme-dark');
  const isDark = body.classList.contains('theme-dark');
  localStorage.setItem('dashboard-theme', isDark ? 'dark' : 'light');
  updateThemeIcon();
  showToast(
    translations[currentLang].themeActivated(isDark),
    'info'
  );
});

function updateThemeIcon() {
  const isDark = body.classList.contains('theme-dark');
  themeToggle.innerHTML = `<i class="fas fa-${isDark ? 'sun' : 'moon'}"></i>`;
}

// === Toast Notifications ===
function showToast(message, type = 'info') {
  const iconMap = {
    info: 'fa-info-circle',
    success: 'fa-check-circle',
    warning: 'fa-exclamation-circle'
  };

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="fas ${iconMap[type] || iconMap.info}"></i>
    <span>${message}</span>
  `;

  document.getElementById('toast-container').appendChild(toast);
  setTimeout(() => toast.remove(), 5000);
}

// === Language Toggle ===
function updateTextContent() {
  const t = translations[currentLang];

  document.title = t.dashboardTitle;
  document.querySelector('.top-bar h1').textContent = t.dashboardTitle;

  const headers = document.querySelectorAll('.panel-header h2');
  if (headers[0]) headers[0].innerHTML = `<i class="fas fa-rocket"></i> ${t.projects}`;
  if (headers[1]) headers[1].innerHTML = `<i class="fas fa-chart-line"></i> ${t.skills}`;
  if (headers[2]) headers[2].innerHTML = `<i class="fas fa-cloud-sun"></i> ${t.digitalStatus}`;
  if (headers[3]) headers[3].innerHTML = `<i class="fab fa-github"></i> ${t.githubActivity}`;
  if (headers[4]) headers[4].innerHTML = `<i class="fas fa-calendar-week"></i> ${t.weeklyProgress}`;
  if (headers[5]) headers[5].innerHTML = `<i class="fas fa-bullseye"></i> ${t.goals}`;
  if (headers[6]) headers[6].innerHTML = `<i class="fas fa-bookmark"></i> ${t.notes}`;
  if (headers[7]) headers[7].innerHTML = `<i class="fas fa-road"></i> ${t.timeline}`;

  const liveBtn = document.querySelector('.link-live');
  const codeBtn = document.querySelector('.link-github');
  if (liveBtn) liveBtn.textContent = t.viewLive;
  if (codeBtn) codeBtn.textContent = t.viewCode;

  const noteEditor = document.getElementById('notion-editor');
  if (noteEditor) {
    noteEditor.setAttribute('placeholder', t.notesPlaceholder);
  }

  const addGoalBtn = document.getElementById('add-goal');
  if (addGoalBtn) {
    addGoalBtn.textContent = t.addGoal;
  }

  // ترجمة العناصر ذات data-key (مثل labels الإحصائيات)
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('dashboard-lang', currentLang);
  updateTextContent();
  // إعادة تحميل كل المحتوى الديناميكي
  loadProjects();
  renderProjectTimeline();
  renderWeeklyProgress();
  loadGoals();
  // إعادة رسم الرسم البياني (لترجمة العنوان)
  const chartContainer = document.getElementById('skillsChart').parentNode;
  chartContainer.innerHTML = '<canvas id="skillsChart"></canvas>';
  initChart();
});

// === Animated Stats ===
function animateStats() {
  const statElements = document.querySelectorAll('.stat-number');
  statElements.forEach((el, i) => {
    const target = +el.dataset.value;
    let count = 0;
    const duration = 2800;
    const increment = target / (duration / 16);

    const update = () => {
      count += increment;
      if (count < target) {
        el.textContent = Math.ceil(count) + (target === 100 ? '%' : '');
        requestAnimationFrame(update);
      } else {
        el.textContent = target + (target === 100 ? '%' : '');
        // تأمين ترجمة الـ label لو لسه فاضي
        const label = el.closest('.stat-card').querySelector('.stat-label');
        const key = label.getAttribute('data-key');
        if (key && !label.textContent.trim()) {
          label.textContent = translations[currentLang][key];
        }
      }
    };
    update();
  });
}

// === Projects ===
function loadProjects() {
  const container = document.getElementById('projects-grid');
  const projList = projects(currentLang);
  container.innerHTML = projList.map(p => `
    <div class="project-card" data-id="${p.id}">
      <div class="project-icon">${p.icon}</div>
      <h3>${p.title}</h3>
      <p>${p.shortDesc}</p>
      <span class="project-status status-${p.status}">
        ${p.status === 'done' ? translations[currentLang].statusDone : translations[currentLang].statusProgress}
      </span>
    </div>
  `).join('');

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      const project = projects(currentLang).find(p => p.id === id);
      openProjectModal(project);
    });
  });
}

function openProjectModal(project) {
  const t = translations[currentLang];
  const modalBody = document.getElementById('modal-body');
  modalBody.innerHTML = `
    <h2>${project.title}</h2>
    <img src="${project.image}" class="project-modal-image" alt="${project.title}">
    <p>${project.description}</p>
    <div class="tech-tags">
      ${project.tech.map(tag => `<span class="tech-tag">${tag}</span>`).join('')}
    </div>
    <div class="modal-links">
      <a href="${project.live}" target="_blank" class="modal-link link-live">${t.viewLive}</a>
      <a href="${project.github}" target="_blank" class="modal-link link-github">${t.viewCode}</a>
    </div>
  `;
  document.getElementById('project-modal').style.display = 'block';
}

document.querySelector('.modal-close').addEventListener('click', () => {
  document.getElementById('project-modal').style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target.id === 'project-modal') {
    document.getElementById('project-modal').style.display = 'none';
  }
});

// === Chart ===
function initChart() {
  const ctx = document.getElementById('skillsChart').getContext('2d');
  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma', 'React'],
      datasets: [{
        label: translations[currentLang].skillLevel, // ← هنا التصحيح!
        data: [95, 90, 85, 80, 90, 60],
        backgroundColor: 'rgba(79, 70, 229, 0.2)',
        borderColor: 'rgba(79, 70, 229, 1)',
        pointBackgroundColor: 'rgba(79, 70, 229, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(79, 70, 229, 1)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          angleLines: { color: 'var(--border)' },
          grid: { color: 'var(--border)' },
          pointLabels: { color: 'var(--text-secondary)', font: { size: 12 } },
          ticks: { display: false }
        }
      },
      plugins: {
        legend: { labels: { color: 'var(--text-secondary)' } }
      }
    }
  });
}

// === GitHub Stats ===
async function fetchGitHubStats() {
  try {
    const username = 'ahmedkhaledfathi2';
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (!res.ok) throw new Error('User not found');
    const data = await res.json();
    const t = translations[currentLang];
    document.getElementById('github-stats').innerHTML = `
      <i class="fab fa-github"></i>
      <span>${data.public_repos} ${t.publicRepos} • ${data.followers} ${t.followers}</span>
    `;
  } catch (err) {
    document.getElementById('github-stats').innerHTML = `
      <i class="fab fa-github"></i>
      <span>${translations[currentLang].loadFailed}</span>
    `;
  }
}

// === GitHub Activity ===
async function fetchGitHubActivity() {
  try {
    const username = 'ahmedkhaledfathi2';
    // ✅ الرابط الصحيح + بدون مسافات
    const res = await fetch(`https://api.github.com/users/${username}/events/public?per_page=5`);
    
    if (res.status === 403) {
      document.getElementById('github-activity').innerHTML = `<p>${translations[currentLang].privateActivity}</p>`;
      return;
    }
    
    if (!res.ok) throw new Error('Failed to fetch events');
    
    const events = await res.json(); // ✅ ده هيبقى Array
    
    if (!Array.isArray(events) || events.length === 0) {
      document.getElementById('github-activity').innerHTML = `<p>${translations[currentLang].noActivity}</p>`;
      return;
    }
    
    const container = document.getElementById('github-activity');
    const t = translations[currentLang];
    const html = events.map(event => {
      let action = '';
      const repo = event.repo && event.repo.name 
        ? event.repo.name.split('/')[1] 
        : 'Unknown';
      
      switch (event.type) {
        case 'PushEvent':
          const commits = event.payload.size || 1;
          action = `${t.pushedCommits} ${commits} ${commits === 1 ? 'commit' : 'commits'} إلى <strong>${repo}</strong>`;
          break;
        case 'IssuesEvent':
          action = `${event.payload.action === 'opened' ? t.openedIssue : t.closedIssue || 'أغلق'} Issue في <strong>${repo}</strong>`;
          break;
        case 'WatchEvent':
          action = `${t.startedFollowing} <strong>${repo}</strong>`;
          break;
        case 'ForkEvent':
          action = `${t.forkedRepo || 'Forked'} <strong>${repo}</strong>`;
          break;
        default:
          action = `${t.otherActivity} <strong>${repo}</strong>`;
      }
      return `<div class="github-event"><i class="fas fa-code-branch"></i><div>${action}</div></div>`;
    }).join('');
    
    container.innerHTML = html;
  } catch (err) {
    console.error('GitHub Activity Error:', err);
    document.getElementById('github-activity').innerHTML = `<p>${translations[currentLang].loadFailed}</p>`;
  }
}


// === Weather ===
async function fetchWeather() {
  try {
    const city = 'Ismailia';
    const apiKey = 'YOUR_OPENWEATHER_API_KEY';
    const t = translations[currentLang];
    if (apiKey === 'YOUR_OPENWEATHER_API_KEY') {
      document.getElementById('weather-status').innerHTML = `
        <i class="fas fa-cloud"></i>
        <span>${t.weatherNotConfigured}</span>
      `;
      return;
    }
    const lang = currentLang === 'ar' ? 'ar' : 'en';
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=${lang}&units=metric`);
    const data = await res.json();
    const temp = Math.round(data.main.temp);
    const desc = data.weather[0].description;
    document.getElementById('weather-status').innerHTML = `
      <i class="fas fa-cloud"></i>
      <span>${temp}°${currentLang === 'ar' ? 'م' : 'C'} — ${desc}</span>
    `;
  } catch (err) {
    document.getElementById('weather-status').innerHTML = `
      <i class="fas fa-cloud"></i>
      <span>${translations[currentLang].loadFailed}</span>
    `;
  }
}

// === Weekly Progress ===
function renderWeeklyProgress() {
  const days = translations[currentLang].days;
  const progresses = [80, 90, 70, 100, 60, 40, 0];
  const html = days.map((day, i) => `
    <div class="week-day">
      <span>${day}</span>
      <div style="width:120px;">
        <div class="progress-bar">
          <div class="progress-fill" style="width:${progresses[i]}%"></div>
        </div>
      </div>
    </div>
  `).join('');
  document.getElementById('progress-weekly').innerHTML = html;
}

// === Goals ===
function loadGoals() {
  const goals = JSON.parse(localStorage.getItem('dashboard-goals') || '[]');
  renderGoals(goals);
}

function renderGoals(goals) {
  const container = document.getElementById('goals-list');
  const t = translations[currentLang];
  if (goals.length === 0) {
    container.innerHTML = `<p style="padding:20px;color:var(--text-secondary);">${t.noGoals}</p>`;
    return;
  }
  container.innerHTML = goals.map((goal, i) => `
    <div class="goal-item">
      <input type="checkbox" class="goal-checkbox" ${goal.completed ? 'checked' : ''} data-index="${i}">
      <span class="goal-text ${goal.completed ? 'completed' : ''}">${goal.text}</span>
    </div>
  `).join('');
  document.querySelectorAll('.goal-checkbox').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const index = e.target.dataset.index;
      const goals = JSON.parse(localStorage.getItem('dashboard-goals') || '[]');
      goals[index].completed = e.target.checked;
      localStorage.setItem('dashboard-goals', JSON.stringify(goals));
      renderGoals(goals);
      showToast(t.goalAdded, 'success');
    });
  });
}

document.getElementById('add-goal').addEventListener('click', () => {
  const t = translations[currentLang];
  const text = prompt(t.addGoal.replace('+ ', ''));
  if (text && text.trim()) {
    const goals = JSON.parse(localStorage.getItem('dashboard-goals') || '[]');
    goals.push({ text: text.trim(), completed: false });
    localStorage.setItem('dashboard-goals', JSON.stringify(goals));
    renderGoals(goals);
    showToast(t.goalAdded, 'success');
  }
});

// === Notes ===
const notionEditor = document.getElementById('notion-editor');
const savedNote = localStorage.getItem('notion-note');
if (savedNote) notionEditor.innerHTML = savedNote;

let notionSaveTimer;
notionEditor.addEventListener('input', () => {
  clearTimeout(notionSaveTimer);
  notionSaveTimer = setTimeout(() => {
    localStorage.setItem('notion-note', notionEditor.innerHTML);
    showToast(translations[currentLang].noteSaved, 'success');
  }, 1000);
});

// === Timeline ===
function renderProjectTimeline() {
  const container = document.getElementById('project-timeline');
  const timeline = projectTimeline(currentLang);
  const t = translations[currentLang];
  container.innerHTML = timeline.map(item => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-date">${t.months[item.date] || item.date}</div>
      <div class="timeline-content">
        <h4>${item.title}</h4>
        <p>${item.description}</p>
      </div>
    </div>
  `).join('');
}

// === Keyboard Shortcuts ===
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'TEXTAREA' || e.target.contentEditable === 'true') return;
  const t = translations[currentLang];
  if (e.key === 'd' || e.key === 'D') {
    themeToggle.click();
  }
  if (e.key === 'g' || e.key === 'G') {
    document.querySelector('.panel:nth-child(4)').scrollIntoView({ behavior: 'smooth' });
    showToast(t.scrolledToGitHub, 'info');
  }
  if (e.key === 'n' || e.key === 'N') {
    notionEditor.focus();
    showToast(t.focusedOnNotes, 'info');
  }
  if (e.key === 'Escape') {
    document.getElementById('project-modal').style.display = 'none';
  }
});

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
  updateTextContent();
  loadProjects();
  animateStats();
  initChart();
  fetchGitHubStats();
  fetchGitHubActivity();
  fetchWeather();
  renderWeeklyProgress();
  loadGoals();
  renderProjectTimeline();
});