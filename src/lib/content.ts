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
    rolesEn: [
      "Odoo Developer",
      "Front-End Web Developer",
      "Data Analyst",
    ],
    rolesAr: [
      "مطور أودو",
      "مطور واجهات أمامية للمواقع",
      "محلل بيانات",
    ],
    tagline: {
      en: "I build scalable Odoo ERP solutions, craft modern web interfaces, and turn raw data into clear, actionable dashboards — delivering end-to-end digital solutions with precision and performance.",
      ar: "أبني حلول أودو ERP متقدمة، وأصمم واجهات ويب عصرية، وأحوّل البيانات الخام إلى لوحات تفاعلية واضحة — أقدم حلولاً رقمية شاملة بدقة وأداء عالي.",
    },
    downloadCV: { en: "Download CV", ar: "تحميل السيرة الذاتية" },
    contactMe: { en: "Contact Me", ar: "تواصل معي" },
    scroll: { en: "Scroll", ar: "اسحب" },
  },
  about: {
    title: { en: "About Me", ar: "نبذة عني" },
    eyebrow: { en: "// who-am-i", ar: "// من-أنا" },
    body: {
      en: "Multi-disciplinary professional based in Riyadh, Saudi Arabia, with 3+ years of hands-on experience in Odoo ERP development, front-end web development, and data analysis. I specialize in building custom Odoo modules with Python and PostgreSQL, crafting responsive web applications with React and Tailwind CSS, and transforming raw data into actionable insights with Power BI and Excel. Skilled in Photoshop for graphic design deliverables including business cards, social media graphics, flyers, and brochures. A graduate in Management Information Systems with a passion for building performant, accessible, and visually compelling digital products.",
      ar: "محترف متعدد التخصصات مقيم في الرياض، السعودية، بخبرة تزيد عن 3 سنوات في تطوير أنظمة أودو ERP وتطوير واجهات الويب وتحليل البيانات. متخصص في بناء موديولات أودو مخصصة باستخدام Python و PostgreSQL، وتطوير تطبيقات ويب متجاوبة باستخدام React و Tailwind CSS، وتحويل البيانات الخام إلى رؤى قابلة للتنفيذ باستخدام Power BI و Excel. ماهر في Photoshop لتصميم بطاقات الأعمال وتصاميم وسائل التواصل الاجتماعي والمنشورات والبروشورات. خريج نظم المعلومات الإدارية بشغف نحو بناء منتجات رقمية عالية الأداء وقابلة للوصول وذات مظهر جذاب.",
    },
    stats: [
      { value: "3+", label: { en: "Years Experience", ar: "سنوات خبرة" } },
      { value: "25+", label: { en: "Projects Delivered", ar: "مشروع منجز" } },
      { value: "1.5+", label: { en: "Odoo ERP Years", ar: "سنة مع أودو ERP" } },
      { value: "MIS", label: { en: "Degree Graduate", ar: "خريج نظم معلومات" } },
    ],
  },
  skills: {
    title: { en: "Skills & Stack", ar: "المهارات والأدوات" },
    eyebrow: { en: "// tech-stack", ar: "// المهارات-التقنية" },
    groups: [
      {
        title: { en: "Backend & ERP", ar: "الباك إند و ERP" },
        items: [
          { name: "Python", level: 85 },
          { name: "Odoo ORM & MVC", level: 88 },
          { name: "PostgreSQL / SQL", level: 82 },
          { name: "XML / QWeb Views", level: 90 },
          { name: "Cron Jobs & Automation", level: 80 },
        ],
      },
      {
        title: { en: "Frontend & UI", ar: "الواجهات الأمامية" },
        items: [
          { name: "React / TypeScript", level: 82 },
          { name: "HTML5 / CSS3", level: 90 },
          { name: "Tailwind CSS / Bootstrap", level: 88 },
          { name: "JavaScript / DOM", level: 85 },
          { name: "Responsive Design", level: 90 },
        ],
      },
      {
        title: { en: "Data Analysis & BI", ar: "تحليل البيانات و BI" },
        items: [
          { name: "Power BI", level: 88 },
          { name: "Excel / Power Query", level: 92 },
          { name: "Data Cleaning & Modeling", level: 85 },
          { name: "Data Visualization", level: 88 },
          { name: "SQL Queries & Reporting", level: 82 },
        ],
      },
      {
        title: { en: "Tools & Design", ar: "الأدوات والتصميم" },
        items: [
          { name: "Git & GitHub", level: 85 },
          { name: "Linux / Terminal", level: 80 },
          { name: "Microsoft Office Suite", level: 92 },
          { name: "Adobe Photoshop", level: 85 },
          { name: "Typing Speed (80+ WPM)", level: 88 },
        ],
      },
    ],
  },
  experience: {
    title: { en: "Experience", ar: "الخبرة العملية" },
    eyebrow: { en: "// timeline", ar: "// المسيرة" },
    items: [
      {
        company: "DesignTech Engineering Consultants",
        role: { en: "Odoo Developer", ar: "مطور أودو" },
        date: { en: "Dec 2024 – Dec 2025", ar: "ديسمبر 2024 – ديسمبر 2025" },
        bullets: {
          en: [
            "Developed and customized Odoo modules to support complex business workflows and automation.",
            "Implemented tailored solutions using Odoo ORM, Python, and PostgreSQL for data management.",
            "Worked with core modules: Project, Timesheets, Sales, Accounting, and Inventory.",
            "Designed Tree, Form, Search, and Kanban views using XML and QWeb templates.",
            "Built automated cron jobs for task scheduling, data synchronization, and report generation.",
          ],
          ar: [
            "تطوير وتخصيص موديولات أودو لدعم سير العمل التشغيلي والأتمتة المعقدة.",
            "تنفيذ حلول مخصصة باستخدام Odoo ORM و Python و PostgreSQL لإدارة البيانات.",
            "العمل على الموديولات الأساسية: المشاريع، الجداول الزمنية، المبيعات، الحسابات، والمخزون.",
            "تصميم وتخصيص واجهات Tree و Form و Search و Kanban باستخدام XML و QWeb.",
            "بناء مهام Cron مؤتمتة لجدولة المهام ومزامنة البيانات وإعداد التقارير.",
          ],
        },
      },
      {
        company: "Freelance",
        role: { en: "Front-End Web Developer", ar: "مطور واجهات أمامية للمواقع" },
        date: { en: "Jan 2023 – Present", ar: "يناير 2023 – حتى الآن" },
        bullets: {
          en: [
            "Designed and developed pixel-perfect, responsive websites and landing pages for diverse clients.",
            "Built modern interfaces with React, TypeScript, Tailwind CSS, Bootstrap, and vanilla JavaScript.",
            "Optimized websites for maximum speed, scalability, SEO compliance, and Core Web Vitals.",
            "Collaborated directly with clients to deliver exact design and functionality requirements.",
          ],
          ar: [
            "تصميم وتطوير مواقع إلكترونية وصفحات هبوط متجاوبة بتصميم احترافي للعملاء.",
            "بناء واجهات حديثة باستخدام React و TypeScript و Tailwind CSS و Bootstrap و JavaScript.",
            "تحسين المواقع من حيث السرعة وقابلية التوسع والتوافق مع محركات البحث وCore Web Vitals.",
            "التعاون المباشر مع العملاء لإنجاز متطلبات التصميم والوظائف بدقة.",
          ],
        },
      },
      {
        company: "Nile Insights Analytics — Cairo, Egypt",
        role: { en: "Data Analyst", ar: "محلل بيانات" },
        date: { en: "Jul 2023 – Jul 2025", ar: "يوليو 2023 – يوليو 2025" },
        bullets: {
          en: [
            "Applied Power Query and Excel to clean, transform, and prepare large datasets for analysis.",
            "Built interactive dashboards using Pivot Tables, Power BI, and advanced charting.",
            "Used SQL to extract, filter, and validate data across multiple sources for accuracy.",
            "Collaborated with stakeholders to translate business requirements into actionable insights.",
            "Automated recurring reports and data pipelines, reducing manual effort by 40%.",
          ],
          ar: [
            "استخدام Power Query و Excel لتنظيف وتحويل وتحضير مجموعات بيانات كبيرة للتحليل.",
            "بناء لوحات تفاعلية باستخدام Pivot Tables و Power BI والرسوم البيانية المتقدمة.",
            "استخدام SQL لاستخراج وتصفية والتحقق من البيانات عبر مصادر متعددة لضمان الدقة.",
            "التعاون مع أصحاب المصلحة لترجمة متطلبات العمل إلى رؤى بيانات قابلة للتنفيذ.",
            "أتمتة التقارير الدورية وخطوط البيانات، مما قلل الجهد اليدوي بنسبة 40%.",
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
    grade: { en: "Overall Grade: Very Good", ar: "التقدير العام: جيد جداً" },
    project: { en: "Graduation Project: Excellent", ar: "مشروع التخرج: ممتاز" },
  },
  courses: {
    title: { en: "Courses & Training", ar: "الدورات والتدريب" },
    eyebrow: { en: "// continuous-learning", ar: "// تعلم-مستمر" },
    items: [
      { name: { en: "Odoo Development", ar: "تطوير أودو" }, provider: { en: "Online", ar: "أونلاين" } },
      { name: { en: "Front-End Web Development (React.js)", ar: "تطوير الواجهات الأمامية (React.js)" }, provider: { en: "Route Academy", ar: "أكاديمية روت" } },
      { name: { en: "Data Analysis & Reporting", ar: "تحليل البيانات والتقارير" }, provider: { en: "Online", ar: "أونلاين" } },
      { name: { en: "Power BI & Data Visualization", ar: "Power BI وتصور البيانات" }, provider: { en: "Online", ar: "أونلاين" } },
      { name: { en: "Adobe Photoshop — Graphic Design", ar: "Adobe Photoshop — التصميم الجرافيكي" }, provider: { en: "Online", ar: "أونلاين" } },
      { name: { en: "ICDL", ar: "ICDL" }, provider: { en: "Smart Academy", ar: "أكاديمية سمارت" } },
      { name: { en: "Digital Marketing Fundamentals", ar: "أساسيات التسويق الرقمي" }, provider: { en: "Google", ar: "جوجل" } },
      { name: { en: "AI & Computer Skills", ar: "الذكاء الاصطناعي ومهارات الحاسب" }, provider: { en: "Ministry of Youth & Sports", ar: "وزارة الشباب والرياضة" } },
    ],
  },
  contact: {
    title: { en: "Let's Build Something", ar: "لنبنِ شيئًا معًا" },
    eyebrow: { en: "// get-in-touch", ar: "// تواصل" },
    subtitle: {
      en: "Based in Riyadh, Saudi Arabia — open to Odoo, front-end, and data analyst opportunities. Drop a message — I reply quickly.",
      ar: "مقيم في الرياض، السعودية — متاح لفرص أودو وتطوير الواجهات وتحليل البيانات. اترك رسالة — أرد بسرعة.",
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
  cv: "/ASHOUR ALI ASHOUR.pdf",
};
