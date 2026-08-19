export type Lang = "en" | "ar";

export const t = {
  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    about: { en: "About", ar: "نبذة" },
    skills: { en: "Skills", ar: "المهارات" },
    experience: { en: "Experience", ar: "الخبرة" },
    projects: { en: "Projects", ar: "المشاريع" },
    education: { en: "Education", ar: "التعليم" },
    courses: { en: "Courses", ar: "الدورات" },
    contact: { en: "Contact", ar: "تواصل" },
  },
  hero: {
    greet: { en: "Hello, I'm", ar: "مرحبًا، أنا" },
    name: { en: "Ashour Ali Ashour", ar: "عاشور علي عاشور" },
    rolesEn: ["Data Analyst", "Odoo Developer", "ERP Specialist", "Web Developer"],
    rolesAr: ["محلل بيانات", "مطور أودو", "أخصائي ERP", "مطور مواقع"],
    tagline: {
      en: "Data Analyst & Odoo Developer based in Riyadh — I turn raw data into clear, interactive dashboards and build, customize, and scale Odoo ERP solutions.",
      ar: "محلل بيانات ومطور أودو مقيم في الرياض — أحوّل البيانات إلى لوحات تفاعلية واضحة، وأبني وأخصص وأطوّر حلول أودو ERP.",
    },
    downloadCV: { en: "Download CV", ar: "تحميل السيرة الذاتية" },
    contactMe: { en: "Contact Me", ar: "تواصل معي" },
    scroll: { en: "Scroll", ar: "اسحب" },
  },
  about: {
    title: { en: "About Me", ar: "نبذة عني" },
    eyebrow: { en: "// who-am-i", ar: "// من-أنا" },
    body: {
      en: "Data Analyst and Odoo Developer based in Riyadh, Saudi Arabia, with 3+ years in front-end development and 1.5+ years in Odoo ERP. Skilled in Power BI, Excel, Power Query, and data modeling — alongside Python, Odoo ORM, PostgreSQL, XML, and QWeb. I build interactive dashboards and elegant interfaces that help teams make confident, data-driven decisions.",
      ar: "محلل بيانات ومطور أودو مقيم في الرياض، السعودية، بخبرة تتجاوز 3 سنوات في تطوير الواجهات الأمامية وسنة ونصف في أودو ERP. أمتلك مهارات قوية في Power BI و Excel و Power Query ونمذجة البيانات — إلى جانب Python و Odoo ORM و PostgreSQL و XML و QWeb. أبني لوحات تفاعلية وواجهات أنيقة تساعد الفرق على اتخاذ قرارات دقيقة مبنية على البيانات.",
    },
    stats: [
      { value: "3+", label: { en: "Years Experience", ar: "سنوات خبرة" } },
      { value: "20+", label: { en: "Projects", ar: "مشروع" } },
      { value: "1.5+", label: { en: "Odoo ERP Years", ar: "سنة مع أودو ERP" } },
      { value: "MIS", label: { en: "Graduate", ar: "خريج" } },
    ],
  },
  skills: {
    title: { en: "Skills & Stack", ar: "المهارات والأدوات" },
    eyebrow: { en: "// tech-stack", ar: "// المهارات-التقنية" },
    groups: [
      {
        title: { en: "Data Analysis & BI", ar: "تحليل البيانات و BI" },
        items: [
          { name: "Power BI", level: 88 },
          { name: "Excel / Power Query", level: 90 },
          { name: "Data Cleaning & Modeling", level: 85 },
          { name: "Data Visualization & Dashboards", level: 88 },
        ],
      },
      {
        title: { en: "Backend & ERP", ar: "الباك إند و ERP" },
        items: [
          { name: "Python", level: 85 },
          { name: "Odoo ORM & MVC", level: 85 },
          { name: "PostgreSQL / SQL", level: 80 },
          { name: "Cron & Automation", level: 78 },
        ],
      },
      {
        title: { en: "Frontend & UI", ar: "الواجهات الأمامية" },
        items: [
          { name: "React / TypeScript", level: 80 },
          { name: "XML / QWeb", level: 90 },
          { name: "HTML5 / CSS3", level: 88 },
          { name: "Tailwind / Bootstrap", level: 85 },
        ],
      },
      {
        title: { en: "Tools & Systems", ar: "الأدوات" },
        items: [
          { name: "Git & GitHub", level: 85 },
          { name: "Linux", level: 78 },
          { name: "Reporting (PDF / QWeb)", level: 82 },
          { name: "Microsoft Office", level: 90 },
        ],
      },
    ],
  },
  experience: {
    title: { en: "Experience", ar: "الخبرة العملية" },
    eyebrow: { en: "// timeline", ar: "// المسيرة" },
    items: [
      {
        company: "Nile Insights Analytics — Cairo, Egypt",
        role: { en: "Data Analyst", ar: "محلل بيانات" },
        date: { en: "Jul 2023 – Jul 2025", ar: "يوليو 2023 – يوليو 2025" },
        bullets: {
          en: [
            "Applied Power Query and Excel to clean and transform datasets for analysis and reporting.",
            "Built interactive dashboards using Pivot Tables and Power BI to summarize key metrics.",
            "Used SQL to extract and filter data, and validated results for accuracy.",
          ],
          ar: [
            "استخدام Power Query و Excel لتنظيف وتحويل البيانات لتحليلها وإعداد التقارير.",
            "بناء لوحات تفاعلية باستخدام Pivot Tables و Power BI لتلخيص المؤشرات الرئيسية.",
            "استخدام SQL لاستخراج وتصفية البيانات والتحقق من دقة النتائج.",
          ],
        },
      },
      {
        company: "DesignTech Engineering Consultants",
        role: { en: "Odoo Developer", ar: "مطور أودو" },
        date: { en: "Dec 2024 – Dec 2025", ar: "ديسمبر 2024 – ديسمبر 2025" },
        bullets: {
          en: [
            "Developed and customized Odoo modules to support business workflows.",
            "Implemented tailored solutions using Odoo ORM and Python.",
            "Worked with core modules: Project, Timesheets, Sales, Accounting.",
            "Designed Tree, Form, Search, and Kanban views using XML and QWeb.",
          ],
          ar: [
            "تطوير وتخصيص موديولات أودو لدعم سير العمل التشغيلي.",
            "تنفيذ حلول مخصصة باستخدام Odoo ORM و Python.",
            "العمل على الموديولات الأساسية: المشاريع، الجداول الزمنية، المبيعات، الحسابات.",
            "تصميم وتخصيص الواجهات Tree و Form و Search و Kanban باستخدام XML و QWeb.",
          ],
        },
      },
      {
        company: "Freelance",
        role: { en: "Front-End Web Developer", ar: "مطور واجهات أمامية" },
        date: { en: "Jan 2023 – Present", ar: "يناير 2023 – حتى الآن" },
        bullets: {
          en: [
            "Designed and developed pixel-perfect, responsive websites and landing pages for various clients.",
            "Built modern interfaces with React, TypeScript, Tailwind CSS, Bootstrap, and JavaScript.",
            "Optimized websites for maximum speed, scalability, and SEO compliance.",
            "Collaborated directly with clients to meet their exact design and functionality requirements.",
          ],
          ar: [
            "تصميم وتطوير مواقع إلكترونية وصفحات هبوط متجاوبة للعديد من العملاء.",
            "بناء واجهات حديثة باستخدام React و TypeScript و Tailwind CSS و Bootstrap و JavaScript.",
            "تحسين أداء المواقع من حيث السرعة وقابلية التوسع والتوافق مع محركات البحث (SEO).",
            "التعاون المباشر مع العملاء لتلبية متطلبات التصميم والوظائف بدقة.",
          ],
        },
      },
    ],
  },
  projects: {
    title: { en: "Featured Projects", ar: "المشاريع المميزة" },
    eyebrow: { en: "// case-studies", ar: "// مشاريع-مختارة" },
    filters: {
      all: { en: "All", ar: "الكل" },
      odoo: { en: "Odoo & ERP", ar: "أودو و ERP" },
      data: { en: "Data Analysis", ar: "تحليل البيانات" },
      frontend: { en: "Web & Sites", ar: "المواقع والويب" },
    },
    viewCode: { en: "View Code", ar: "عرض الكود" },
    viewLive: { en: "Live Preview", ar: "معاينة حية" },
    viewDashboard: { en: "View Dashboard", ar: "عرض اللوحة" },
    items: [
      {
        name: { en: "Todo Task Management — Odoo Module", ar: "نظام إدارة المهام — موديول أودو" },
        description: {
          en: "A full custom Odoo module: tasks, history, timesheet validation, archiving, mass actions, cron jobs for late tasks, PDF reports, wizards, and full AR/EN support.",
          ar: "موديول أودو مخصص بالكامل: مهام، سجل، تتبع للجداول الزمنية، أرشفة، إجراءات جماعية، مهام Cron للمهام المتأخرة، تقارير PDF، معالجات، ودعم عربي/إنجليزي كامل.",
        },
        tags: ["Odoo", "Python", "ORM", "PostgreSQL", "XML", "QWeb"],
        kind: "odoo",
        image: "/projects/todo-tasks.webp",
        link: "https://github.com/22AshourAli/Todo-Task-App",
      },
      {
        name: { en: "Walmart Sales Dashboard — Power BI", ar: "لوحة مبيعات Walmart — Power BI" },
        description: {
          en: "An interactive Power BI dashboard turning raw Walmart sales data into clear KPIs, regional trends, and decision-ready visual reports.",
          ar: "لوحة تفاعلية بـ Power BI تحوّل بيانات مبيعات Walmart الخام إلى مؤشرات أداء رئيسية واتجاهات إقليمية وتقارير بصرية جاهزة للقرار.",
        },
        tags: ["Power BI", "DAX", "Power Query", "Data Modeling"],
        kind: "data",
        image: "/projects/dashboard-1.webp",
        link: "/projects/dashboard-1.webp",
      },
      {
        name: { en: "Odoo Sales Data Dashboard — Power BI", ar: "لوحة بيانات مبيعات أودو — Power BI" },
        description: {
          en: "A Power BI dashboard that cleans, models, and visualizes Odoo 18 sales data to surface revenue patterns and performance insights.",
          ar: "لوحة Power BI تنظّف وتنمذج وتعرض بيانات مبيعات Odoo 18 لإبراز أنماط الإيرادات ورؤى الأداء.",
        },
        tags: ["Power BI", "Excel", "SQL", "Odoo"],
        kind: "data",
        image: "/projects/dashboard-2.webp",
        link: "/projects/dashboard-2.webp",
      },
      {
        name: { en: "E-Commerce App", ar: "تطبيق متجر إلكتروني" },
        description: {
          en: "A modern e-commerce storefront with product catalog, cart, filtering, and a clean responsive UI — deployed live.",
          ar: "متجر إلكتروني حديث مع كتالوج منتجات وسلة تسوق وفلترة وواجهة نظيفة متجاوبة — منشور حيًا.",
        },
        tags: ["JavaScript", "HTML", "CSS", "LocalStorage"],
        kind: "frontend",
        image: "/projects/e-commerce.webp",
        link: "https://22ashourali.github.io/E-Commerce-App/",
      },
      {
        name: { en: "CRUD Application", ar: "تطبيق CRUD" },
        description: {
          en: "A fully functional CRUD app with client-side persistence (localStorage): add, edit, search, and delete products.",
          ar: "تطبيق CRUD متكامل مع حفظ محلي (localStorage): إضافة وتعديل وبحث وحذف للمنتجات.",
        },
        tags: ["JavaScript", "LocalStorage", "DOM", "CSS"],
        kind: "frontend",
        image: "/projects/crud.webp",
        link: "https://22ashourali.github.io/CRUD/",
      },
      {
        name: { en: "Yummy — Recipe Explorer", ar: "Yummy — مستكشف الوصفات" },
        description: {
          en: "A dynamic food web app with meal categories, live search, and interactive recipe details from a public API.",
          ar: "تطبيق ويب ديناميكي للطعام مع تصنيفات وجبات وبحث مباشر وتفاصيل وصفات تفاعلية من واجهة عامة.",
        },
        tags: ["JavaScript", "API", "Bootstrap", "DOM"],
        kind: "frontend",
        image: "/projects/yummy.webp",
        link: "https://22ashourali.github.io/yummy-app/",
      },
      {
        name: { en: "Game Store", ar: "متجر ألعاب" },
        description: {
          en: "A sleek gaming store interface with trending games, genres, and smooth browsing interactions.",
          ar: "واجهة متجر ألعاب أنيقة مع ألعاب رائجة وأنواع وتصفح سلس.",
        },
        tags: ["HTML", "CSS", "JavaScript"],
        kind: "frontend",
        image: "/projects/games.webp",
        link: "https://22ashourali.github.io/Game_Store/",
      },
    ],
  },
  education: {
    title: { en: "Education", ar: "التعليم" },
    eyebrow: { en: "// academia", ar: "// الأكاديمية" },
    degree: { en: "Bachelor's in Management Information Systems (MIS)", ar: "بكالوريوس في نظم المعلومات الإدارية" },
    year: { en: "Graduated 2024", ar: "تخرج 2024" },
    grade: { en: "Overall Grade: Very Good", ar: "التقدير العام: جيد جدا" },
    project: { en: "Graduation Project: Excellent", ar: "مشروع التخرج: ممتاز" },
  },
  courses: {
    title: { en: "Courses & Training", ar: "الدورات والتدريب" },
    eyebrow: { en: "// continuous-learning", ar: "// تعلم-مستمر" },
    items: [
      { name: { en: "Odoo Development", ar: "تطوير أودو" }, provider: { en: "Online", ar: "أونلاين" } },
      { name: { en: "Front-End Web Development (React.js)", ar: "تطوير الواجهات الأمامية (React.js)" }, provider: { en: "Route Academy", ar: "أكاديمية روت" } },
      { name: { en: "Data Analysis & Reporting", ar: "تحليل البيانات والتقارير" }, provider: { en: "Online", ar: "أونلاين" } },
      { name: { en: "ICDL", ar: "ICDL" }, provider: { en: "Smart Academy", ar: "أكاديمية سمارت" } },
      { name: { en: "Digital Marketing Fundamentals", ar: "أساسيات التسويق الرقمي" }, provider: { en: "Google", ar: "جوجل" } },
      { name: { en: "AI & Computer Skills", ar: "الذكاء الاصطناعي ومهارات الحاسب" }, provider: { en: "Ministry of Youth & Sports", ar: "وزارة الشباب والرياضة" } },
      { name: { en: "Graphic Design (Photoshop)", ar: "التصميم الجرافيكي (فوتوشوب)" }, provider: { en: "Online", ar: "أونلاين" } },
    ],
  },
  contact: {
    title: { en: "Let's Build Something", ar: "لنبنِ شيئًا معًا" },
    eyebrow: { en: "// get-in-touch", ar: "// تواصل" },
    subtitle: {
      en: "Based in Riyadh, Saudi Arabia — open to data analyst, Odoo, and front-end opportunities. Drop a message — I reply quickly.",
      ar: "مقيم في الرياض، السعودية — متاح لفرص تحليل البيانات وأودو وتطوير الواجهات. اترك رسالة — أرد بسرعة.",
    },
    badge: { en: "Available for opportunities", ar: "متاح للفرص" },
    location: { en: "Riyadh, Saudi Arabia", ar: "الرياض، السعودية" },
    form: {
      name: { en: "Your Name", ar: "اسمك" },
      email: { en: "Email Address", ar: "البريد الإلكتروني" },
      phone: { en: "Phone Number", ar: "رقم الهاتف" },
      message: { en: "Your Message", ar: "رسالتك" },
      send: { en: "Send Message", ar: "إرسال الرسالة" },
      sending: { en: "Sending...", ar: "جاري الإرسال..." },
      success: { en: "Message sent! I'll get back to you soon.", ar: "تم إرسال الرسالة! سأرد عليك قريبًا." },
      error: { en: "Something went wrong. Please try again.", ar: "حدث خطأ. حاول مرة أخرى." },
    },
    cards: {
      email: { en: "Email", ar: "البريد" },
      phone: { en: "Phone", ar: "الهاتف" },
      whatsapp: { en: "WhatsApp", ar: "واتساب" },
      linkedin: { en: "LinkedIn", ar: "لينكد إن" },
    },
  },
  footer: {
    rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
    built: { en: "Crafted with precision by Ashour Ali Ashour.", ar: "مصنوع بدقة بواسطة عاشور علي عاشور." },
  },
} as const;

export const personal = {
  name: "Ashour Ali Ashour",
  email: "ashourali1v@gmail.com",
  phone: "+966 539220371",
  phoneRaw: "+966539220371",
  whatsapp: "https://wa.me/966539220371",
  github: "https://github.com/22AshourAli",
  linkedin: "https://www.linkedin.com/in/ashour-ali-476590284/",
  formspree: "https://formspree.io/f/xzdoeogp",
  cv: "/AshourAli_CV.pdf",
};
