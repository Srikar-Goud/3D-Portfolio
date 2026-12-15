export const projects = [
  {
    number: '01',
    title: 'ShopMyUniform',
    subtitle: 'School uniform store',
    description:
      'Parents can find their school’s catalog, order uniforms and ask a Gemini assistant about sizes or delivery.',
    decision:
      'Order status changes after checkout, so I gave Gemini tools to look up current order records in MongoDB.',
    stack: ['React', 'Node.js', 'MongoDB', 'Gemini'],
    github: 'https://github.com/Srikar-Goud/shopmyuniform',
    href: 'https://shopmyuniform1.vercel.app/',
    images: [
      '/projects/shopmyuniform-home.png',
      '/projects/shopmyuniform-orders.png',
      '/projects/shopmyuniform-products.png',
    ],
  },
  {
    number: '02',
    title: 'Fairway Forward',
    subtitle: 'Digital Heroes assignment',
    description:
      'Golfers enter scores, choose a charity and track their participation in monthly draws.',
    decision:
      'Only the five most recent scores count. I used a PostgreSQL trigger to enforce that rule even when members enter rounds out of order.',
    stack: ['React', 'Supabase', 'PostgreSQL'],
    github: 'https://github.com/Srikar-Goud/fairway-forward',
    href: 'https://fairway-forward-nine.vercel.app/',
    images: [
      '/projects/fairway-home.png',
      '/projects/fairway-dashboard.png',
      '/projects/fairway-charities.png',
    ],
  },
  {
    number: '03',
    title: 'Talkly',
    subtitle: 'Real-time chat · Tutorial adaptation',
    description:
      'A messaging app based on Burak Örkmez’s MERN chat tutorial. I added conversation links, tab history and local database profiling.',
    decision:
      'To make Back and Forward reopen the right conversation, I store the active chat or tab in the URL.',
    stack: ['React', 'Socket.IO', 'MongoDB'],
    github: 'https://github.com/Srikar-Goud/Realtime-Chat',
    href: 'https://realtime-chat-1-izcu.onrender.com/',
    tutorial: 'https://github.com/burakorkmez/fullstack-chat-app',
    images: [
      '/projects/realtime-chat-login.png',
      '/projects/realtime-chat-settings.png',
    ],
  },
  {
    number: '04',
    title: 'AI Résumé Analyzer',
    subtitle: 'Résumé feedback · Tutorial adaptation',
    description:
      'A JavaScript Mastery tutorial build that compares a résumé with a job description. I revised the upload screen and switched feedback to Claude Sonnet 4.',
    decision:
      'To help applicants catch the wrong résumé before analysis, I show the selected PDF’s name and size with a remove button.',
    stack: ['React', 'Puter.js', 'Zustand'],
    github: 'https://github.com/Srikar-Goud/ai-resume-analyzer',
    href: 'https://puter.com/app/jsm-ai-resume-analyzer-87',
    tutorial: 'https://github.com/adrianhajdin/ai-resume-analyzer',
    images: [
      '/projects/resume-analyzer-dashboard.png',
      '/projects/resume-analyzer-loading.png',
    ],
  },
];

export const skills = [
  'JavaScript',
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'MySQL',
  'REST APIs',
  'Git',
  'GitHub',
  'Three.js',
];

export const experience = [
  {
    period: 'JUN 2025 — DEC 2025',
    role: 'Frontend Web Developer Intern',
    company: 'Raise Digital · Hyderabad',
    description:
      'I built 10+ responsive React components and worked with the backend team to connect them to 5+ REST APIs. I split the frontend bundle and lazy-loaded components to reduce the code needed on first load.',
    stack: ['React', 'JavaScript', 'CSS', 'REST APIs'],
    href: '/Nemuri-Srikar-Goud-Resume.pdf',
    link: 'View résumé',
  },
  {
    period: 'MAR 2025',
    role: 'Electronics internship',
    company: 'Ambest Technovation · Hyderabad',
    description:
      'My project explored how to reduce static power consumption in idle circuits using reconfigurable power switches that tolerate manufacturing variation.',
    stack: ['Circuit design', 'Static power', 'Multi-mode switches'],
  },
  {
    period: 'JUL 2024 — AUG 2024',
    role: 'Front-end development program',
    company: 'Raise Digital',
    description:
      'I built a single-page website for the program’s final project.',
    href: '/certificates/raise-digital-web-development.pdf',
    link: 'Project completion certificate',
  },
];

export const education = {
  degree: 'B.Tech — Electronics & Communication Engineering',
  institution: 'CMR Institute of Technology · Hyderabad',
  period: 'CLASS OF 2026',
  grade: '8.49 / 10 CGPA',
};

export const codingPlatforms = [
  {
    name: 'LeetCode',
    handle: '22R01A0449',
    href: 'https://leetcode.com/u/22R01A0449/',
  },
  {
    name: 'GeeksforGeeks',
    handle: '22r01a0449',
    href: 'https://www.geeksforgeeks.org/profile/22r01a0449',
  },
  {
    name: 'CodeChef',
    handle: 'srikargoud',
    href: 'https://www.codechef.com/users/srikargoud',
  },
  {
    name: 'Take U Forward',
    handle: 'srikargoud',
    href: 'https://takeuforward.org/profile/srikargoud',
  },
];

export const certificates = [
  {
    title: 'Exploratory Data Analysis — Gold Assessment',
    issuer: 'FutureSkills Prime / IT-ITeS SSC / NASSCOM',
    date: '05 Aug 2026',
    image: '/certificates/eda-gold-assessment.jpg',
    pdf: '/certificates/eda-gold-assessment.pdf',
  },
  {
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    date: '04 Oct 2025',
    image: '/certificates/postman-api-fundamentals.jpg',
    pdf: '/certificates/postman-api-fundamentals.pdf',
  },
  {
    title: 'AI Foundation',
    issuer: 'Hexart.In / Li2 Edu',
    date: '11 Jul 2025',
    image: '/certificates/ai-foundation.jpg',
    pdf: '/certificates/ai-foundation.pdf',
  },
  {
    title: 'Explore Machine Learning using Python',
    issuer: 'Infosys / Springboard',
    date: '26 Jun 2025',
    image: '/certificates/infosys-machine-learning-python.jpg',
    pdf: '/certificates/infosys-machine-learning-python.pdf',
  },
  {
    title: 'Python 101 for Data Science',
    issuer: 'Cognitive Class / IBM Developer Skills Network',
    date: '07 Feb 2025',
    image: '/certificates/ibm-python-101.jpg',
    pdf: '/certificates/ibm-python-101.pdf',
  },
  {
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE / HP Foundation',
    date: '16 Mar 2025',
    image: '/certificates/hp-data-science-analytics.jpg',
    pdf: '/certificates/hp-data-science-analytics.pdf',
  },
  {
    title: "MongoDB Developer's Toolkit",
    issuer: 'GeeksforGeeks / MongoDB',
    date: 'Date not shown',
    image: '/certificates/mongodb-developers-toolkit.jpg',
    pdf: '/certificates/mongodb-developers-toolkit.pdf',
  },
  {
    title: 'Ethical Hacking Virtual Internship',
    issuer: 'AICTE / EduSkills',
    date: 'Jan–Mar 2025',
    image: '/certificates/ethical-hacking-internship.jpg',
    pdf: '/certificates/ethical-hacking-internship.pdf',
  },
  {
    title: 'Ethical Hacking',
    issuer: 'EduSkills Academy',
    date: '11 Mar 2025',
    image: '/certificates/ethical-hacking-completion.jpg',
    pdf: '/certificates/ethical-hacking-completion.pdf',
  },
  {
    title: 'Web Development Front-End Project Completion',
    issuer: 'Raise Digital',
    date: '20 Aug 2024',
    image: '/certificates/raise-digital-web-development.jpg',
    pdf: '/certificates/raise-digital-web-development.pdf',
  },
  {
    title: 'Exploratory Data Analysis — Course Completion',
    issuer: 'FutureSkills Prime / IT-ITeS SSC / NASSCOM',
    date: '03 Aug 2026',
    image: '/certificates/eda-completion.jpg',
    pdf: '/certificates/eda-completion.pdf',
  },
  {
    title: "Space Brainiac: Kalam's Quiz — Participation",
    issuer: "Kalam's Institute of Youth Excellence",
    date: '07 Oct 2024',
    image: '/certificates/space-brainiac-kalams-quiz.jpg',
    pdf: '/certificates/space-brainiac-kalams-quiz.pdf',
  },
];
