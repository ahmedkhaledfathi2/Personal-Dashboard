document.getElementById('lang-toggle').addEventListener('click', () => {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('dashboard-lang', currentLang);

  // تحديث اتجاه الصفحة وخصائص اللغة في الـ HTML
  document.documentElement.lang = currentLang === 'ar' ? 'ar' : 'en';
  document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  // تحديث النصوص والمحتوى الديناميكي عند تغيير اللغة
  updateTextContent();
  loadProjects();
  renderProjectTimeline();
  renderWeeklyProgress();
  fetchGitHubStats();
  fetchGitHubActivity();
  fetchWeather();
  loadGoals();
  initChart();
});
// === Notifications (Mute / Unmute) ===
const notifBell = document.getElementById('notif-bell');
const notifBadge = document.getElementById('notif-badge');
let notificationsMuted = localStorage.getItem('dashboard-notif-muted') === 'true';
let notifCount = 0;

function updateNotifUI() {
  if (!notifBell) return;
  const icon = notifBell.querySelector('i');

  if (notificationsMuted) {
    notifBell.classList.add('notif-muted');
    if (icon) icon.classList.replace('fa-bell', 'fa-bell-slash');
    if (notifBadge) notifBadge.style.display = 'none';
  } else {
    notifBell.classList.remove('notif-muted');
    if (icon) icon.classList.replace('fa-bell-slash', 'fa-bell');
  }
}

if (notifBell) {
  notifBell.addEventListener('click', () => {
    notificationsMuted = !notificationsMuted;
    localStorage.setItem('dashboard-notif-muted', notificationsMuted);

    // عند إعادة تفعيل الإشعارات، نعتبر أن كل الإشعارات مقروءة
    if (!notificationsMuted && notifBadge) {
      notifCount = 0;
      notifBadge.style.display = 'none';
    }

    updateNotifUI();
  });

  // ضبط الشكل عند تحميل الصفحة حسب الحالة المخزّنة
  updateNotifUI();
}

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
  // لو الإشعارات مقفولة، لا تُظهر أي Toasts
  if (notificationsMuted) return;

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

  // تحديث عدّاد الإشعارات على الجرس
  if (notifBadge) {
    notifCount += 1;
    notifBadge.textContent = notifCount;
    notifBadge.style.display = 'flex';
  }

  setTimeout(() => toast.remove(), 5000);
}




// === Language Toggle ===
function updateTextContent() {
  console.log("Changing to:", currentLang);
  const t = translations[currentLang];
  document.title = t.dashboardTitle;
  document.querySelector('.top-bar h1').textContent = t.dashboardTitle;

  const headers = document.querySelectorAll('.panel-header h2');
  if (headers[0]) headers[0].innerHTML = `<span>${t.projects}</span><i class="fas fa-rocket"></i>`;
  if (headers[1]) headers[1].innerHTML = `<i class="fas fa-chart-line"></i> ${t.skills}`;
  if (headers[2]) headers[2].innerHTML = `<i class="fas fa-cloud-sun"></i> ${t.digitalStatus}`;
  if (headers[3]) headers[3].innerHTML = `<i class="fab fa-github"></i> ${t.githubActivity}`;
  if (headers[4]) headers[4].innerHTML = `<i class="fas fa-calendar-week"></i> ${t.weeklyProgress}`;
  if (headers[5]) headers[5].innerHTML = `<i class="fas fa-bullseye"></i> ${t.goals}`;
  if (headers[6]) headers[6].innerHTML = `<i class="fas fa-clock"></i> ${t.focusSession}`;
  if (headers[7]) headers[7].innerHTML = `<i class="fas fa-bookmark"></i> ${t.notes}`;
  if (headers[8]) headers[8].innerHTML = `<i class="fas fa-road"></i> ${t.timeline}`;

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

  // تحديث نصوص تايمر التركيز
  updateFocusUI();

  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });

  // تحديث زر عرض المزيد
  const showMoreBtn = document.getElementById('show-more-btn');
  if (showMoreBtn) {
    const icon = showMoreBtn.querySelector('i');
    if (showAllProjects) {
      icon.className = 'fas fa-minus';
    } else {
      icon.className = 'fas fa-plus';
    }
  }
}


// === Projects ===
let showAllProjects = false;
let currentProjectFilter = 'all';

function getFilteredProjects() {
  const allProjects = projects(currentLang);
  if (currentProjectFilter === 'done') {
    return allProjects.filter(p => p.status === 'done');
  }
  if (currentProjectFilter === 'progress') {
    return allProjects.filter(p => p.status === 'progress');
  }
  return allProjects;
}

function loadProjects() {
  const container = document.getElementById('projects-grid');
  const filtered = getFilteredProjects();
  const displayed = showAllProjects ? filtered : filtered.slice(0, 2);

  container.innerHTML = displayed.map(p => `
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

function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  if (!filterButtons.length) return;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      currentProjectFilter = filter;
      showAllProjects = false; // رجوع للوضع المختصر عند تغيير الفلتر

      // تفعيل الزر المختار فقط
      filterButtons.forEach(b => b.classList.toggle('active', b === btn));

      loadProjects();
      updateTextContent(); // لتحديث أيقونة زر عرض المزيد إذا لزم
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

// === زر عرض المزيد ===
document.getElementById('show-more-btn').addEventListener('click', () => {
  showAllProjects = !showAllProjects;
  loadProjects();
  updateTextContent(); // لتحديث أيقونة الزر
});

// === إغلاق المودال (الضمان الكامل) ===
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-close')) {
    document.getElementById('project-modal').style.display = 'none';
  }
});

window.addEventListener('click', (e) => {
  if (e.target.id === 'project-modal') {
    document.getElementById('project-modal').style.display = 'none';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('project-modal').style.display = 'none';
  }
});

// === Chart ===
let skillsChartInstance = null;

function initChart() {
  const ctx = document.getElementById('skillsChart').getContext('2d');

  // لو فيه رسم بياني قديم، امسحه قبل إنشاء واحد جديد
  if (skillsChartInstance) {
    skillsChartInstance.destroy();
  }

  skillsChartInstance = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma', 'React'],
      datasets: [{
        label: translations[currentLang].skillLevel,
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
    const res = await fetch(`https://api.github.com/users/${username}/events/public?per_page=5`);

    if (res.status === 403) {
      document.getElementById('github-activity').innerHTML = `<p>${translations[currentLang].privateActivity}</p>`;
      return;
    }

    if (!res.ok) throw new Error('Failed to fetch events');

    const events = await res.json();
    if (!Array.isArray(events) || events.length === 0) {
      document.getElementById('github-activity').innerHTML = `<p>${translations[currentLang].noActivity}</p>`;
      return;
    }

    const container = document.getElementById('github-activity');
    const t = translations[currentLang];
    const html = events.map(event => {
      let action = '';
      const repo = event.repo?.name ? event.repo.name.split('/')[1] : 'Unknown';

      switch (event.type) {
        case 'PushEvent':
          const commits = event.payload.size || 1;
          action = `${commits} ${commits === 1 ? 'commit' : 'commits'} ${t.pushedCommits} <strong>${repo}</strong>`;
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
      document.getElementById('weather-status').innerHTML = `<i class="fas fa-cloud"></i><span>${t.weatherNotConfigured}</span>`;
      return;
    }
    const lang = currentLang === 'ar' ? 'ar' : 'en';
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=${lang}&units=metric`);
    const data = await res.json();
    const temp = Math.round(data.main.temp);
    const desc = data.weather[0].description;
    document.getElementById('weather-status').innerHTML = `<i class="fas fa-cloud"></i><span>${temp}°${currentLang === 'ar' ? 'م' : 'C'} — ${desc}</span>`;
  } catch (err) {
    document.getElementById('weather-status').innerHTML = `<i class="fas fa-cloud"></i><span>${translations[currentLang].loadFailed}</span>`;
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

// === Streak Counter ===
function updateStreakStat() {
  const streakEl = document.getElementById('streak-number');
  if (!streakEl) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const stored = JSON.parse(localStorage.getItem('dashboard-streak') || 'null');

  let current = 1;
  const todayStr = today.toISOString().slice(0, 10);

  if (stored && stored.lastDate) {
    const last = new Date(stored.lastDate);
    last.setHours(0, 0, 0, 0);
    const diffDays = Math.round((today - last) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      // نفس اليوم، حافظ على نفس الـ streak
      current = stored.current || 1;
    } else if (diffDays === 1) {
      // يوم جديد متتابع
      current = (stored.current || 1) + 1;
    } else {
      // انقطاع في الأيام، نرجع للبداية
      current = 1;
    }
  }

  localStorage.setItem('dashboard-streak', JSON.stringify({
    current,
    lastDate: todayStr
  }));

  streakEl.dataset.value = current;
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
  if (e.key === 'd' || e.key === 'D') themeToggle.click();
  if (e.key === 'g' || e.key === 'G') document.querySelector('.panel:nth-child(4)').scrollIntoView({ behavior: 'smooth' });
  if (e.key === 'n' || e.key === 'N') notionEditor.focus();
});

// === Side Navigation ===
function initSideNav() {
  const navButtons = document.querySelectorAll('.side-nav-btn');
  if (!navButtons.length) return;

  navButtons.forEach(btn => {
    const targetSelector = btn.getAttribute('data-target');
    const targetEl = document.querySelector(targetSelector);
    if (!targetEl) return;

    btn.addEventListener('click', () => {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const sections = Array.from(navButtons)
    .map(btn => {
      const sel = btn.getAttribute('data-target');
      const el = document.querySelector(sel);
      return el ? { btn, el } : null;
    })
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    let active = null;

    sections.forEach(({ btn, el }) => {
      const rect = el.getBoundingClientRect();
      const offsetTop = rect.top + window.scrollY;
      if (scrollPos >= offsetTop - 120) {
        active = btn;
      }
    });

    if (active) {
      navButtons.forEach(b => b.classList.toggle('active', b === active));
    }
  });
}

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
  // ربط أحداث الإغلاق (أول شيء)
  const modal = document.getElementById('project-modal');
  const modalClose = document.querySelector('.modal-close');
  if (modalClose) {
    modalClose.addEventListener('click', () => modal.style.display = 'none');
  }
  window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.style.display = 'none';
  });

  // تحميل المحتوى
  updateTextContent();
  updateStreakStat();
  loadProjects();
  animateStats();
  initChart();
  fetchGitHubStats();
  fetchGitHubActivity();
  fetchWeather();
  renderWeeklyProgress();
  loadGoals();
  renderProjectTimeline();
  initProjectFilters();
  initSideNav();
});

// === Subtle Entrance Animations ===
document.addEventListener('DOMContentLoaded', () => {
  const animatedItems = [
    ...document.querySelectorAll('.stat-card'),
    ...document.querySelectorAll('.panel')
  ];

  animatedItems.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 80 * index);
  });
});

// === Focus Timer ===
let focusDuration = 25 * 60; // seconds
let focusRemaining = focusDuration;
let focusInterval = null;
let focusRunning = false;

function formatFocusTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function updateFocusUI() {
  const timeEl = document.getElementById('focus-time');
  const progressEl = document.getElementById('focus-progress');
  const toggleBtn = document.getElementById('focus-toggle');
  const resetBtn = document.getElementById('focus-reset');
  const t = translations[currentLang];

  if (timeEl) timeEl.textContent = formatFocusTime(focusRemaining);

  if (progressEl) {
    const ratio = 1 - (focusRemaining / focusDuration);
    progressEl.style.width = `${Math.max(0, Math.min(1, ratio)) * 100}%`;
  }

  if (toggleBtn) {
    if (!focusRunning && focusRemaining === focusDuration) {
      toggleBtn.textContent = t.focusStart;
    } else if (focusRunning) {
      toggleBtn.textContent = t.focusPause;
    } else {
      toggleBtn.textContent = t.focusResume;
    }
  }

  if (resetBtn) {
    resetBtn.textContent = t.focusReset;
  }

  const btn25 = document.getElementById('focus-25');
  const btn45 = document.getElementById('focus-45');
  if (btn25 && btn45) {
    btn25.textContent = t.focus25;
    btn45.textContent = t.focus45;
  }
}

// === Focus Sessions History (declared early for use in timer) ===
function saveFocusSession(duration) {
  const sessions = JSON.parse(localStorage.getItem('dashboard-focus-sessions') || '[]');
  sessions.push({
    date: new Date().toISOString(),
    duration: duration
  });

  // حفظ آخر 50 جلسة فقط
  const recentSessions = sessions.slice(-50);
  localStorage.setItem('dashboard-focus-sessions', JSON.stringify(recentSessions));

  updateFocusHistory();
}

function setFocusDuration(minutes) {
  const wasRunning = focusRunning;
  if (focusInterval) {
    clearInterval(focusInterval);
    focusInterval = null;
  }
  focusDuration = minutes * 60;
  focusRemaining = focusDuration;
  focusRunning = false;

  document.querySelectorAll('.focus-preset-btn').forEach(btn => btn.classList.remove('active'));
  const targetBtn = document.getElementById(minutes === 25 ? 'focus-25' : 'focus-45');
  if (targetBtn) targetBtn.classList.add('active');

  updateFocusUI();

  if (wasRunning) {
    startFocusTimer();
  }
}

function startFocusTimer() {
  if (focusRunning) return;
  focusRunning = true;
  updateFocusUI();

  if (focusInterval) clearInterval(focusInterval);

  focusInterval = setInterval(() => {
    focusRemaining -= 1;
    if (focusRemaining <= 0) {
      clearInterval(focusInterval);
      focusInterval = null;
      focusRunning = false;
      const completedDuration = focusDuration / 60; // تحويل من ثواني إلى دقائق
      focusRemaining = 0;
      updateFocusUI();
      showToast(translations[currentLang].sessionEnded, 'success');
      // حفظ الجلسة المكتملة
      if (completedDuration > 0) {
        saveFocusSession(completedDuration);
      }
      return;
    }
    updateFocusUI();
  }, 1000);
}

function pauseFocusTimer() {
  if (!focusRunning) return;
  focusRunning = false;
  if (focusInterval) {
    clearInterval(focusInterval);
    focusInterval = null;
  }
  updateFocusUI();
}

function resetFocusTimer() {
  if (focusInterval) {
    clearInterval(focusInterval);
    focusInterval = null;
  }
  focusRunning = false;
  focusRemaining = focusDuration;
  updateFocusUI();
}

document.addEventListener('DOMContentLoaded', () => {
  const btn25 = document.getElementById('focus-25');
  const btn45 = document.getElementById('focus-45');
  const toggleBtn = document.getElementById('focus-toggle');
  const resetBtn = document.getElementById('focus-reset');

  if (btn25) {
    btn25.addEventListener('click', () => setFocusDuration(25));
  }
  if (btn45) {
    btn45.addEventListener('click', () => setFocusDuration(45));
  }
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (focusRunning) {
        pauseFocusTimer();
      } else {
        if (focusRemaining <= 0) {
          focusRemaining = focusDuration;
        }
        startFocusTimer();
      }
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => resetFocusTimer());
  }

  // إعداد الحالة الابتدائية (25 دقيقة افتراضياً)
  setFocusDuration(25);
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

// ========================================
// NEW FEATURES: Color Picker, Drag & Drop, Focus History, Mobile
// ========================================

// === Color Picker ===
const colorPresets = {
  '#4f46e5': { main: '#4f46e5', light: '#f0f0ff' },
  '#3b82f6': { main: '#3b82f6', light: '#dbeafe' },
  '#10b981': { main: '#10b981', light: '#d1fae5' },
  '#f59e0b': { main: '#f59e0b', light: '#fef3c7' },
  '#ec4899': { main: '#ec4899', light: '#fce7f3' },
  '#ef4444': { main: '#ef4444', light: '#fee2e2' },
  '#6366f1': { main: '#6366f1', light: '#e0e7ff' },
  '#14b8a6': { main: '#14b8a6', light: '#ccfbf1' }
};

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

function getLightColor(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return '#f0f0ff';
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1)`;
}

function applyColor(color) {
  const root = document.documentElement;
  const lightColor = colorPresets[color]?.light || getLightColor(color);

  root.style.setProperty('--accent', color);
  root.style.setProperty('--accent-light', lightColor);

  localStorage.setItem('dashboard-color', color);

  // تحديث الألوان في الشارت
  if (skillsChartInstance) {
    skillsChartInstance.data.datasets[0].backgroundColor = lightColor;
    skillsChartInstance.data.datasets[0].borderColor = color;
    skillsChartInstance.data.datasets[0].pointBackgroundColor = color;
    skillsChartInstance.update();
  }

  showToast(translations[currentLang].colorChanged, 'success');
}

function initColorPicker() {
  const colorBtn = document.getElementById('color-picker-btn');
  const colorMenu = document.getElementById('color-picker-menu');
  const customInput = document.getElementById('color-custom-input');
  const savedColor = localStorage.getItem('dashboard-color') || '#4f46e5';

  // تطبيق اللون المحفوظ
  applyColor(savedColor);

  // تحديث Custom Input
  customInput.value = savedColor;

  // إظهار/إخفاء القائمة
  if (colorBtn && colorMenu) {
    colorBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      colorMenu.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!colorMenu.contains(e.target) && e.target !== colorBtn) {
        colorMenu.classList.remove('show');
      }
    });
  }

  // Preset Colors
  document.querySelectorAll('.color-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      const color = btn.getAttribute('data-color');
      document.querySelectorAll('.color-preset').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      customInput.value = color;
      applyColor(color);
      colorMenu.classList.remove('show');
    });

    if (btn.getAttribute('data-color') === savedColor) {
      btn.classList.add('active');
    }
  });

  // Custom Color
  if (customInput) {
    customInput.addEventListener('change', (e) => {
      const color = e.target.value;
      document.querySelectorAll('.color-preset').forEach(b => b.classList.remove('active'));
      applyColor(color);
      colorMenu.classList.remove('show');
    });
  }
}

// === Drag & Drop ===
let draggedElement = null;

function initDragAndDrop() {
  const panels = document.querySelectorAll('.draggable-panel');
  const mainGrid = document.getElementById('main-grid');

  // تحميل الترتيب المحفوظ
  const savedOrder = localStorage.getItem('dashboard-panel-order');
  if (savedOrder) {
    try {
      const order = JSON.parse(savedOrder);
      const panelsArray = Array.from(panels);
      order.forEach((id, index) => {
        const panel = panelsArray.find(p => p.id === id);
        if (panel) {
          mainGrid.appendChild(panel);
        }
      });
    } catch (e) {
      console.error('Failed to load panel order:', e);
    }
  }

  panels.forEach(panel => {
    panel.addEventListener('dragstart', (e) => {
      draggedElement = panel;
      panel.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/html', panel.outerHTML);
    });

    panel.addEventListener('dragend', () => {
      panel.classList.remove('dragging');
      document.querySelectorAll('.draggable-panel').forEach(p => p.classList.remove('drag-over'));
    });

    panel.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';

      const afterElement = getDragAfterElement(mainGrid, e.clientY);
      const dragging = document.querySelector('.dragging');

      if (afterElement == null) {
        mainGrid.appendChild(dragging);
      } else {
        mainGrid.insertBefore(dragging, afterElement);
      }
    });

    panel.addEventListener('dragenter', (e) => {
      e.preventDefault();
      if (panel !== draggedElement) {
        panel.classList.add('drag-over');
      }
    });

    panel.addEventListener('dragleave', () => {
      panel.classList.remove('drag-over');
    });

    panel.addEventListener('drop', (e) => {
      e.preventDefault();
      panel.classList.remove('drag-over');

      if (draggedElement && draggedElement !== panel) {
        const panelsArray = Array.from(mainGrid.querySelectorAll('.draggable-panel'));
        const order = panelsArray.map(p => p.id);
        localStorage.setItem('dashboard-panel-order', JSON.stringify(order));
        showToast(translations[currentLang].orderSaved, 'success');
      }
    });
  });
}

function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.draggable-panel:not(.dragging)')];

  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;

    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// === Focus Sessions History ===
function updateFocusHistory() {
  const sessions = JSON.parse(localStorage.getItem('dashboard-focus-sessions') || '[]');
  const t = translations[currentLang];

  // حساب الإحصائيات
  const today = new Date().toDateString();
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const todaySessions = sessions.filter(s => new Date(s.date).toDateString() === today);
  const weekSessions = sessions.filter(s => new Date(s.date) >= weekAgo);

  const todayMinutes = todaySessions.reduce((sum, s) => sum + s.duration, 0);
  const weekMinutes = weekSessions.reduce((sum, s) => sum + s.duration, 0);
  const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0);

  // تحديث الإحصائيات
  const todayEl = document.getElementById('focus-today');
  const weekEl = document.getElementById('focus-week');
  const totalEl = document.getElementById('focus-total');

  if (todayEl) todayEl.textContent = todayMinutes;
  if (weekEl) weekEl.textContent = weekMinutes;
  if (totalEl) totalEl.textContent = totalMinutes;

  // تحديث قائمة الجلسات (آخر 5)
  const sessionsList = document.getElementById('focus-sessions-list');
  if (sessionsList) {
    const recentSessions = sessions.slice(-5).reverse();

    if (recentSessions.length === 0) {
      sessionsList.innerHTML = `<p style="text-align:center;color:var(--text-secondary);padding:20px;">${t.noSessionsYet}</p>`;
    } else {
      sessionsList.innerHTML = recentSessions.map(session => {
        const date = new Date(session.date);
        const dateStr = date.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
        return `
          <div class="focus-session-item">
            <span class="focus-session-date">${dateStr}</span>
            <span class="focus-session-duration">${session.duration} ${t.focusMinutes}</span>
          </div>
        `;
      }).join('');
    }
  }
}


// === Mobile Navigation ===
function initMobileNav() {
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const sideNav = document.getElementById('side-nav');

  if (mobileToggle && sideNav) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation(); // منع انتشار الحدث
      sideNav.classList.toggle('show');
      mobileToggle.classList.toggle('active');
    });

    // إغلاق القائمة عند الضغط على زر
    sideNav.querySelectorAll('.side-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          sideNav.classList.remove('show');
          mobileToggle.classList.remove('active');
        }
      });
    });

    // إغلاق القائمة عند الضغط خارجها
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        // تأكد من إن الضغطة مش على الزر أو القائمة
        const isClickOnToggle = mobileToggle.contains(e.target) || e.target === mobileToggle;
        const isClickOnNav = sideNav.contains(e.target);

        if (!isClickOnToggle && !isClickOnNav && sideNav.classList.contains('show')) {
          sideNav.classList.remove('show');
          mobileToggle.classList.remove('active');
        }
      }
    });
  } else {
    console.warn('Mobile nav elements not found:', { mobileToggle, sideNav });
  }
}

// === Initialize All New Features ===
document.addEventListener('DOMContentLoaded', () => {
  initColorPicker();
  initDragAndDrop();
  updateFocusHistory();
  initMobileNav();

  // تحديث Focus History عند تغيير اللغة
  const originalUpdateTextContent = updateTextContent;
  updateTextContent = function () {
    originalUpdateTextContent();
    updateFocusHistory();
  };
});
