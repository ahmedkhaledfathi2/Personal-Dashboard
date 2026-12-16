// translations.js
const translations = {
  ar: {
    // Stats Labels
    statProjects: "المشاريع",
    statSkills: "المهارات",
    statLive: "مشاريع منشورة",
    statStreak: "التزام متواصل",

    // GitHub Stats
    publicRepos: "مشروع عام",
    followers: "متابع",

    // Projects Filters
    filterAll: "الكل",
    filterCompleted: "منتهي",
    filterInProgress: "قيد التطوير",

    // Focus / Productivity
    focusSession: "جلسة التركيز",
    focus25: "25 دقيقة",
    focus45: "45 دقيقة",
    focusStart: "بدء",
    focusPause: "إيقاف مؤقت",
    focusResume: "استكمال",
    focusReset: "إعادة التعيين",

    // Clock
    localTime: "الوقت المحلي",

    // Weekly Progress
    weeklyEmpty: "لسه مفيش جلسات تركيز مسجلة. ابدأ جلسة من قسم «جلسة التركيز» والمخطط هيتحرك لوحده.",
    weeklySessions: "جلسة تركيز مسجلة هذا الأسبوع",

    // Chart
    skillLevel: "مستوى المهارات",

    // GitHub Activity
    noActivity: "لا يوجد نشاط حديث",
    

    noDescription: "بدون وصف",


    // Weekly Days
    days: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],

    // Goals
    noGoals: "لا توجد أهداف بعد",

    // === باقي العناصر (من الترجمة الكاملة) ===
    dashboardTitle: "لوحة التحكم",
    projects: "مشاريعي",
    skills: "مهاراتي",
    digitalStatus: "حالتي الرقمية",
    githubActivity: "نشاطي على GitHub",
    weeklyProgress: "تقدمي هذا الأسبوع",
    goals: "أهدافي",
    notes: "ملاحظاتي",
    timeline: "خط سير المشاريع",
    
    viewLive: "عرض مباشر",
    viewCode: "كود المشروع",
    addGoal: "+ إضافة هدف",
    notesPlaceholder: "ابدأ الكتابة هنا...",
    
    loading: "جارٍ التحميل...",
    githubLoading: "جارٍ التحميل...",
    weatherLoading: "جارٍ جلب الطقس...",
    loadFailed: "فشل في التحميل",
    
    pushedCommits: "دفَع commits إلى",
    openedIssue: "فتح Issue في",
    startedFollowing: "بدأ متابعة",
    otherActivity: "نشاط في",
    
    statusDone: "منتهي",
    statusProgress: "قيد التطوير",
    
    timelineProjectIdea: "فكرة مشروع سكيتو",
    timelineUIDesign: "تصميم واجهة المستخدم",
    timelinePortfolio: "تنفيذ البروفايل الشخصي",
    timelineEpilepsyProject: "مشروع تخرج: رعاية مرضى الصرع",
    timelineCV: "تطوير السيرة الذاتية التفاعلية",
    
    timelineDescIdea: "بدأت الفكرة من تجربة حقيقية في مقهى محلي.",
    timelineDescUIDesign: "استخدمت Figma لتصميم تجربة مستخدم سلسة.",
    timelineDescPortfolio: "أول مشروع كامل بلمسة عربية احترافية.",
    timelineDescEpilepsy: "نظام متكامل بدرجة A.",
    timelineDescCV: "نسخة إنجليزية فقط للسوق العالمي.",
    
    themeActivated: mode => `تم تفعيل الوضع ${mode === 'dark' ? 'الداكن' : 'الفاتح'}`,
    scrolledToGitHub: "تم الانتقال إلى نشاط GitHub",
    focusedOnNotes: "تم التركيز على الملاحظات",
    goalAdded: "تم إضافة الهدف",
    noteSaved: "تم حفظ الملاحظة",
    sessionEnded: "انتهت جلسة التركيز!",
    
    // Color Picker
    colorPicker: "اختيار اللون",
    colorCustom: "لون مخصص",
    colorChanged: "تم تغيير اللون",
    
    // Drag & Drop
    dragToReorder: "اسحب لإعادة الترتيب",
    orderSaved: "تم حفظ الترتيب",
    
    // Focus History
    focusHistory: "تاريخ الجلسات",
    focusToday: "اليوم",
    focusWeek: "هذا الأسبوع",
    focusTotal: "المجموع",
    focusMinutes: "دقيقة",
    noSessionsYet: "لا توجد جلسات بعد",
    
    months: {
      "ديسمبر 2024": "ديسمبر 2024",
      "يناير 2025": "يناير 2025",
      "فبراير 2025": "فبراير 2025",
      "مارس 2025": "مارس 2025",
      "أبريل 2025": "أبريل 2025"
    }
  },
  en: {
    // Stats Labels
    statProjects: "Projects",
    statSkills: "Skills",
    statLive: "Live Projects",
    statStreak: "Day Streak",

    // GitHub Stats
    publicRepos: "public repos",
    followers: "followers",

    // Projects Filters
    filterAll: "All",
    filterCompleted: "Completed",
    filterInProgress: "In Progress",

    // Focus / Productivity
    focusSession: "Focus Session",
    focus25: "25 min",
    focus45: "45 min",
    focusStart: "Start",
    focusPause: "Pause",
    focusResume: "Resume",
    focusReset: "Reset",

    // Clock
    localTime: "Local time",

    // Weekly Progress
    weeklyEmpty: "No focus sessions recorded yet. Start one in the Focus Session panel and this chart fills itself.",
    weeklySessions: "focus sessions recorded this week",

    // Chart
    skillLevel: "Skill Level",

    // GitHub Activity
    noActivity: "No recent activity",


    noDescription: "No description",


    // Weekly Days
    days: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],

    // Goals
    noGoals: "No goals yet",

    // === Rest ===
    dashboardTitle: "Dashboard",
    projects: "Projects",
    skills: "Skills",
    digitalStatus: "Digital Status",
    githubActivity: "GitHub Activity",
    weeklyProgress: "Weekly Progress",
    goals: "Goals",
    notes: "Notes",
    timeline: "Project Timeline",
    
    viewLive: "Live Demo",
    viewCode: "Project Code",
    addGoal: "+ Add Goal",
    notesPlaceholder: "Start writing here...",
    
    loading: "Loading...",
    githubLoading: "Loading...",
    weatherLoading: "Fetching weather...",
    loadFailed: "Failed to load",
    
    pushedCommits: "Pushed commits to",
    openedIssue: "Opened an Issue in",
    startedFollowing: "Started following",
    otherActivity: "Activity in",
    
    statusDone: "Completed",
    statusProgress: "In Progress",
    
    timelineProjectIdea: "Skeeto Cafe Idea",
    timelineUIDesign: "UI Design",
    timelinePortfolio: "Personal Portfolio Development",
    timelineEpilepsyProject: "Graduation Project: Epilepsy Care System",
    timelineCV: "Interactive CV Development",
    
    timelineDescIdea: "The idea started from a real experience at a local café.",
    timelineDescUIDesign: "Used Figma to design a smooth user experience.",
    timelineDescPortfolio: "First full project with a professional Arabic touch.",
    timelineDescEpilepsy: "A complete system graded A.",
    timelineDescCV: "English-only version for the global market.",
    
    themeActivated: mode => `Theme set to ${mode === 'dark' ? 'dark' : 'light'}`,
    scrolledToGitHub: "Scrolled to GitHub activity",
    focusedOnNotes: "Focused on notes",
    goalAdded: "Goal added",
    noteSaved: "Note saved",
    sessionEnded: "Focus session ended!",
    
    // Color Picker
    colorPicker: "Choose Color",
    colorCustom: "Custom",
    colorChanged: "Color changed",
    
    // Drag & Drop
    dragToReorder: "Drag to reorder",
    orderSaved: "Order saved",
    
    // Focus History
    focusHistory: "Session History",
    focusToday: "Today",
    focusWeek: "This Week",
    focusTotal: "Total",
    focusMinutes: "min",
    noSessionsYet: "No sessions yet",
    
    months: {
      "ديسمبر 2024": "Dec 2024",
      "يناير 2025": "Jan 2025",
      "فبراير 2025": "Feb 2025",
      "مارس 2025": "Mar 2025",
      "أبريل 2025": "Apr 2025"
    }
  }
};

let currentLang = localStorage.getItem('dashboard-lang') || 'ar';
