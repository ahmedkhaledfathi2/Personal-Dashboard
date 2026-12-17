// projects.js
// كل مشروع هنا موجود فعلاً على حساب جيت هاب، والصور سكرين شوت حقيقية من الموقع نفسه.
const projects = (lang = 'ar') => [
  {
    id: 'skitu',
    title: lang === 'ar' ? 'كافيه سكيتو' : 'Skitu Cafe',
    shortDesc: lang === 'ar' ? 'موقع كافيه كامل بالعربي مع سلة وحساب الطلب.' : 'A full Arabic café site with cart and WhatsApp checkout.',
    icon: lang === 'ar' ? 'س' : 'S',
    status: 'done',
    image: 'assets/shots/skitu.jpg',
    description: lang === 'ar'
      ? 'موقع كافيه كامل بالعربي: منيو مقسّم بالتصنيفات مع المقاسات والأسعار، سلة، وحساب الطلب عبر واتساب. فيه وضع ليلي وتبديل بين العربي والإنجليزي، وبيانات المنيو محفوظة محليًا.'
      : 'A complete Arabic café site: category-based menu with sizes and prices, a cart, and order checkout over WhatsApp. Dark mode and Arabic/English switching, with the menu data kept locally.',
    tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    live: 'https://ahmedkhaledfathi2.github.io/Skitu-Cafe/',
    github: 'https://github.com/ahmedkhaledfathi2/Skitu-Cafe'
  },
  {
    id: 'cent',
    title: lang === 'ar' ? 'كافيه Cent' : 'Cent Cafe',
    shortDesc: lang === 'ar' ? 'واجهة عميل + نظام كاشير في مشروع واحد.' : 'Customer site plus a cashier system in one project.',
    icon: lang === 'ar' ? 'C' : 'C',
    status: 'done',
    image: 'assets/shots/cent.jpg',
    description: lang === 'ar'
      ? 'نظام كافيه بواجهتين: موقع للعميل (منيو، طلب من الطاولة، أو دليفري) ونظام كاشير منفصل للطلبات والتحضير. الاتنين بيقروا ويكتبوا في نفس المنيو والطلبات، وبيتزامنوا بين التابات في نفس المتصفح.'
      : 'A café system with two interfaces: a customer site (menu, order from the table, or delivery) and a separate cashier system for orders and preparation. Both read and write the same menu and orders, syncing across tabs in the same browser.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://ahmedkhaledfathi2.github.io/Cent-Cafe/',
    github: 'https://github.com/ahmedkhaledfathi2/Cent-Cafe'
  },
  {
    id: 'hala',
    title: lang === 'ar' ? 'حالا دليفري' : 'Hala Delivery',
    shortDesc: lang === 'ar' ? 'تطبيق دليفري لتصفح المطاعم وطلب الأكل.' : 'A delivery app for browsing restaurants and ordering food.',
    icon: lang === 'ar' ? 'ح' : 'H',
    status: 'progress',
    image: 'assets/shots/hala.jpg',
    description: lang === 'ar'
      ? 'تطبيق دليفري: تصنيفات، مطاعم قريبة مع وقت التوصيل وأقل أوردر، صفحة منيو لكل مطعم، وسلة. الواجهة عربية بالكامل وبتشتغل على الموبايل.'
      : 'A delivery app: categories, nearby restaurants with delivery time and minimum order, a menu page per restaurant, and a cart. Fully Arabic and built mobile-first.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://hala-delivery.pages.dev',
    github: 'https://github.com/ahmedkhaledfathi2/hala-delivery'
  },
  {
    id: 'olimpico',
    title: lang === 'ar' ? 'أوليمبيكو بادل' : 'Olimpico Padel',
    shortDesc: lang === 'ar' ? 'حجز ملاعب بادل مع اختيار الميعاد.' : 'Padel court booking with slot selection.',
    icon: lang === 'ar' ? 'أ' : 'O',
    status: 'progress',
    image: 'assets/shots/olimpico.jpg',
    description: lang === 'ar'
      ? 'موقع حجز ملاعب بادل: اختيار الملعب والموعد، عرض المواعيد المتاحة، وتأكيد الحجز. تصميم غامق بصور الملاعب، ومتجاوب مع الموبايل.'
      : 'A padel court booking site: pick a court and a slot, see what is available, and confirm the booking. Dark design with court photography, responsive on mobile.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://olimpico.pages.dev',
    github: 'https://github.com/ahmedkhaledfathi2/olimpico-padel-booking'
  },
  {
    id: 'nazm',
    title: lang === 'ar' ? 'صفحة هبوط «نُظُم»' : 'Nazm Landing Page',
    shortDesc: lang === 'ar' ? 'صفحة هبوط عربية لمنتج رقمي.' : 'An Arabic landing page for a digital product.',
    icon: lang === 'ar' ? 'ن' : 'N',
    status: 'done',
    image: 'assets/shots/nazm.jpg',
    description: lang === 'ar'
      ? 'صفحة هبوط لمنتج رقمي: هيرو، مميزات، آراء، أسعار، وفورم تسجيل. عربية بالكامل ومتجاوبة، ومعاها وضع ليلي.'
      : 'A landing page for a digital product: hero, features, testimonials, pricing, and a signup form. Fully Arabic, responsive, with dark mode.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://ahmedkhaledfathi2.github.io/Landing-Page/',
    github: 'https://github.com/ahmedkhaledfathi2/Landing-Page'
  },
  {
    id: 'dashboard',
    title: lang === 'ar' ? 'لوحة التحكم الشخصية' : 'Personal Dashboard',
    shortDesc: lang === 'ar' ? 'لوحة واحدة للمشاريع والمهارات والتركيز.' : 'One dashboard for projects, skills and focus.',
    icon: lang === 'ar' ? 'ل' : 'D',
    status: 'done',
    image: 'assets/shots/dashboard.jpg',
    description: lang === 'ar'
      ? 'لوحة تحكم شخصية: المشاريع، المهارات، جلسات تركيز بمؤقت، أهداف، ملاحظات، وخط زمني. كل حاجة بتتحفظ في المتصفح، وفيه وضع ليلي وتبديل لغة.'
      : 'A personal dashboard: projects, skills, a focus timer with session history, goals, notes, and a timeline. Everything is saved in the browser, with dark mode and language switching.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
    live: 'https://ahmedkhaledfathi2.github.io/Personal-Dashboard/',
    github: 'https://github.com/ahmedkhaledfathi2/Personal-Dashboard'
  },
  {
    id: 'portfolio',
    title: lang === 'ar' ? 'البروفايل الشخصي' : 'Personal Portfolio',
    shortDesc: lang === 'ar' ? 'بروفايل ثنائي اللغة بمشاريع حقيقية.' : 'A bilingual portfolio with real projects.',
    icon: lang === 'ar' ? 'ب' : 'P',
    status: 'done',
    image: 'assets/shots/portfolio.jpg',
    description: lang === 'ar'
      ? 'بروفايل شخصي بالعربي والإنجليزي مع تبديل لغة، قسم نبذة، مهارات، مشاريع حقيقية بصور من الموقع نفسه، وخط زمني. تصميم غامق بلون واحد مميز.'
      : 'A personal portfolio in Arabic and English with language switching, an about section, skills, real projects with screenshots taken from the sites themselves, and a timeline. Dark design with a single accent colour.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://ahmedkhaledfathi2.github.io/My-Portfolio/',
    github: 'https://github.com/ahmedkhaledfathi2/My-Portfolio'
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
