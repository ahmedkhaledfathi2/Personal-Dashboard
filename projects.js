// projects.js
const projects = (lang = 'ar') => [
  {
    id: 'portfolio',
    title: lang === 'ar' ? 'البروفايل الشخصي' : 'Personal Portfolio',
    shortDesc: lang === 'ar' ? 'عرض احترافي لمهاراتي ومشاريعي.' : 'Professional showcase of my skills and projects.',
    icon: lang === 'ar' ? 'ب' : 'P',
    status: 'done',
    image: 'https://via.placeholder.com/600x300/4f46e5/ffffff?text=Portfolio',
    description: lang === 'ar' 
      ? 'بروفايل شخصي مصمم بعناية، يدعم اللغتين العربية والإنجليزية بشكل منفصل، مع تركيز على تجربة المستخدم.'
      : 'A carefully crafted portfolio supporting Arabic and English separately, with a focus on user experience.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Figma'],
    live: 'https://ahmedkhaledfathi2.github.io/My-Portfolio/',
    github: 'https://github.com/ahmedkhaledfathi2/My-Portfolio'
  },
  {
    id: 'skitu',
    title: lang === 'ar' ? 'كافيه سكيتو' : 'Skitu Cafe',
    shortDesc: lang === 'ar' ? 'نظام حجز طاولات ذكي.' : 'Smart table reservation system.',
    icon: lang === 'ar' ? 'س' : 'S',
    status: 'progress',
    image: 'https://via.placeholder.com/600x300/0ea5e9/ffffff?text=Skeeto+Cafe',
    description: lang === 'ar'
      ? 'مشروع كامل يحاكي كافيه حقيقي، مع واجهة عميل وواجهة إدارة، يدعم الحجز الفوري.'
      : 'A full project simulating a real café, with client and admin interfaces, supporting instant booking.',
    tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    live: 'https://ahmedkhaledfathi2.github.io/Skitu-Cafe/',
    github: 'https://github.com/ahmedkhaledfathi2/Skitu-Cafe'
  },
  {
    id: 'landing',
    title: lang === 'ar' ? 'صفحة لاندينج' : 'Landing Page',
    shortDesc: lang === 'ar' ? 'صفحة هبوط جذابة لمنتج رقمي.' : 'Engaging landing page for a digital product.',
    icon: lang === 'ar' ? 'ل' : 'L',
    status: 'done',
    image: 'https://via.placeholder.com/600x300/7c3aed/ffffff?text=Landing+Page',
    description: lang === 'ar'
      ? 'تصميم عصري مع أنميشن سلس، متوافق مع جميع الشاشات، ومُحسّن للتحويلات.'
      : 'Modern design with smooth animations, fully responsive, and conversion-optimized.',
    tech: ['HTML', 'CSS', 'GSAP', 'Responsive'],
    live: 'https://ahmedkhaledfathi2.github.io/Landing-Page/',
    github: 'https://github.com/ahmedkhaledfathi2/Landing-Page'
  },
  
  {
    id: 'cv',
    title: lang === 'ar' ? 'السيرة الذاتية' : 'Interactive CV',
    shortDesc: lang === 'ar' ? 'سيرة ذاتية تفاعلية باللغة الإنجليزية.' : 'Interactive CV in English only.',
    icon: lang === 'ar' ? 'س' : 'C',
    status: 'done',
    image: 'https://via.placeholder.com/600x300/10b981/ffffff?text=Interactive+CV',
    description: lang === 'ar'
      ? 'CV حديث يعرض المهارات والمشاريع بطريقة تفاعلية، مصمم بالكامل باللغة الإنجليزية كما تفضلت.'
      : 'A modern CV showcasing skills and projects interactively, designed entirely in English as preferred.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://your-cv.netlify.app',
    github: 'https://github.com/your-cv'
  }
];

const projectTimeline = (lang = 'ar') => [
  {
    date: "ديسمبر 2024",
    title: translations[lang].timelineProjectIdea,
    description: translations[lang].timelineDescIdea
  },
  {
    date: "يناير 2025",
    title: translations[lang].timelineUIDesign,
    description: translations[lang].timelineDescUIDesign
  },
  {
    date: "فبراير 2025",
    title: translations[lang].timelinePortfolio,
    description: translations[lang].timelineDescPortfolio
  },
  {
    date: "مارس 2025",
    title: translations[lang].timelineEpilepsyProject,
    description: translations[lang].timelineDescEpilepsy
  },
  {
    date: "أبريل 2025",
    title: translations[lang].timelineCV,
    description: translations[lang].timelineDescCV
  }
];
