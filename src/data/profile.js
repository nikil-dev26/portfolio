/**
 * ALL PORTFOLIO CONTENT LIVES HERE.
 * Edit this file to update the site — components read from it.
 *
 * Pending items: leave a value as `null` (or an empty array) and the UI
 * shows a clearly marked "pending" state instead of a fake link or detail.
 * Paths are relative to /public (e.g. 'images/me.jpg' → public/images/me.jpg).
 */

export const personal = {
  name: 'Nikil V',
  title: 'Full Stack Web Developer',
  location: 'Erode, Tamil Nadu, India',
  email: 'nikilvijay2605@gmail.com',
  phone: '+91 9787719121',
  phoneHref: '+919787719121',
  whatsapp: '919787719121',
  whatsappGreeting: "Hi Nikil, I came across your portfolio and would like to connect.",
  // Portrait cutout with transparent background (PNG/WebP, ~4:5). Backdrop is drawn by the site.
  profileImage: 'images/nikil-portrait.webp',
  profileImageIsPlaceholder: false,
  resume: 'resume/Nikil-V-Resume.pdf',
  intro:
    'I turn ideas into practical, user-focused web applications — responsive React interfaces on the front, Node.js and Express APIs with MongoDB behind them.',
  bio: 'I am a self-driven and detail-oriented professional with a strong interest in technology and software development. I enjoy analysing problems and turning ideas into practical, user-focused solutions. I am committed to continuous learning, adapt quickly to new tools and technologies, and take pride in delivering high-quality work. My goal is to build meaningful digital products while growing my technical and professional skills.',
  objective:
    'My career goal is to become a skilled and innovative software professional who creates meaningful solutions through technology. I aim to strengthen my technical expertise, continuously learn emerging technologies, and contribute to real-world projects. I aspire to grow into a responsible professional who combines problem-solving, creativity, and teamwork to make a positive impact in the software industry.',
};

export const social = [
  { name: 'GitHub', handle: 'nikil-dev26', url: 'https://github.com/nikil-dev26', icon: 'github' },
  { name: 'LinkedIn', handle: 'nikil2002', url: 'https://www.linkedin.com/in/nikil2002', icon: 'linkedin' },
];

export const skills = [
  {
    group: 'Frontend',
    icon: 'layout',
    blurb: 'Interfaces that adapt to every screen.',
    items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Responsive Web Design'],
    span: 'lg:col-span-2',
  },
  {
    group: 'Backend',
    icon: 'server',
    blurb: 'APIs and server logic.',
    items: ['Node.js', 'Express.js', 'REST API Development', 'Frontend & Backend Integration'],
  },
  { group: 'Programming Language', icon: 'terminal', blurb: 'The language behind the stack.', items: ['JavaScript (ES6+)'] },
  { group: 'Database', icon: 'database', blurb: 'Modelling and storing data.', items: ['MongoDB', 'Mongoose'] },
  { group: 'Design', icon: 'palette', blurb: 'Layouts with clear hierarchy.', items: ['Basic UI Design', 'Responsive Layout Design'] },
  { group: 'Tools', icon: 'git', blurb: 'Version control and collaboration.', items: ['Git', 'GitHub'] },
  {
    group: 'Additional Skills',
    icon: 'shield',
    blurb: 'What keeps applications secure and working.',
    items: [
      'Authentication & Authorization',
      'Web Security Fundamentals',
      'Application Testing & Debugging',
      'API Integration',
      'Problem-Solving',
    ],
    span: 'lg:col-span-2',
  },
];

export const experience = [
  {
    role: 'Web Developer',
    company: 'Sorting Society',
    duration: 'Present',
    current: true,
    summary:
      'Recently joined as a Web Developer, focusing on web application development, frontend implementation, and practical software development workflows.',
    points: [],
    tech: [],
  },
  {
    role: 'Web Developer',
    company: 'Smart Global Solutions',
    duration: '3 Months',
    current: false,
    summary: null,
    points: [
      'Contributed to the development of an internal company project.',
      'Built responsive web pages using HTML5, CSS3, and JavaScript.',
      'Implemented backend functionality using PHP.',
      'Managed database operations using MySQL.',
      'Worked on frontend and backend integration.',
      'Performed basic testing and debugging to improve application functionality.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    institution: 'Erode Arts and Science College, Erode',
    department: 'Computer Applications',
    year: '2024',
    score: '8.1 / 10',
    scoreLabel: 'CGPA',
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    short: 'B.Sc CS',
    institution: 'Nandha Arts and Science College, Erode',
    department: 'Computer Science',
    year: '2022',
    score: '7.8 / 10',
    scoreLabel: 'CGPA',
  },
  {
    degree: 'Higher Secondary Certificate',
    short: 'HSC',
    institution: 'Government Boys Higher Secondary School, Perundurai',
    department: null,
    year: '2019',
    score: '76.2%',
    scoreLabel: 'Percentage',
  },
];

export const training = [
  { title: 'MERN Stack Development Training', kind: 'Training', duration: '4 Months', icon: 'book' },
  { title: 'MERN Stack Developer Internship', kind: 'Internship', duration: '3 Months', icon: 'briefcase' },
];
export const totalInternship = '3 Months';

/**
 * Projects — fill in technologies / github / live / screenshot when ready.
 * `null` or [] = shown as pending. Never put a placeholder URL here.
 */
const pending = { technologies: [], github: null, live: null, screenshot: null };

export const projects = [
  {
    id: 'worksphere',
    name: 'WorkSphere',
    title: 'AI-Powered HRMS, Payroll & Face Recognition Attendance System',
    description:
      'An AI-powered Human Resource Management System designed to simplify employee management, payroll processing, and automated attendance tracking using face recognition technology.',
    hue: 18,
    ...pending,
    screenshot: 'images/projects/worksphere.jpg',
    technologies: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'face-api.js'],
    github: 'https://github.com/nikil-dev26/teambook-hrms',
  },
  {
    id: 'resolvex',
    name: 'ResolveX',
    title: 'Real-Time Customer Support Helpdesk with Live Chat',
    description:
      'A real-time customer support platform that enables efficient ticket management, live chat communication, and issue resolution to improve customer support operations.',
    hue: 228,
    ...pending,
    screenshot: 'images/projects/resolvex.jpg',
    technologies: ['React.js', 'Supabase', 'PostgreSQL', 'Realtime', 'Tailwind CSS'],
    github: 'https://github.com/nikil-dev26/resolvex',
  },
  {
    id: 'campussync',
    name: 'CampusSync',
    title: 'Student–Staff Management & Attendance Tracking System',
    description:
      'An integrated campus management system designed to manage student and staff information, streamline academic administration, and simplify attendance tracking.',
    hue: 160,
    ...pending,
    screenshot: 'images/projects/campussync.jpg',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/nikil-dev26/student-staff-management',
    
  },
  {
    id: 'complaint-hub',
    name: 'Real-Time Complaint HUB',
    title: 'Customer Complaint & Support Management System',
    description:
      'A centralized complaint management platform that enables users to submit complaints, track their status, and communicate with support teams through a streamlined resolution process.',
    hue: 340,
    ...pending,
  },
  {
    id: 'nexacart',
    name: 'NexaCart AI',
    title: 'Intelligent E-Commerce Platform with AI-Powered Product Recommendations',
    description:
      'An intelligent e-commerce platform designed to deliver a personalized shopping experience through product discovery, seamless purchasing workflows, and AI-powered product recommendations.',
    hue: 40,
    ...pending,
  },
  {
    id: 'taskora',
    name: 'Taskora',
    title: 'Modern Task Management & Productivity Application',
    description:
      'A modern productivity application that helps users organize tasks, manage priorities, track progress, and improve daily workflow efficiency through an intuitive interface.',
    hue: 200,
    ...pending,
  },
  {
    id: 'nexfolio',
    name: 'NexFolio',
    title: 'Personal Developer Portfolio Website',
    description:
      'A modern and responsive personal portfolio website designed to showcase technical skills, projects, professional background, and achievements through a clean and engaging user experience.',
    hue: 268,
    ...pending,
    screenshot: 'images/projects/nexfolio.jpg',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'JavaScript (ES6+)', 'Web3Forms'],
    github: 'https://github.com/nikil-dev26/portfolio',
  },
];

export const certifications = [
  {
    title: 'MERN Stack Development Certification',
    issuer: 'Qtree Technologies, Coimbatore',
    year: '2026',
    grade: 'A',
    achievement: 'Successfully completed MERN Stack Development Training with Grade A.',
    // Add the certificate photo to public/images/ and set e.g. 'images/mern-certificate.jpg'
    image: "images/mern-certificate.jpg",
    imageAlt: 'MERN Stack Development certificate issued to Nikil V by Qtree Technologies, Coimbatore, 2026, Grade A',
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'training', label: 'Training' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
