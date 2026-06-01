import { Github, Linkedin, Mail } from 'lucide-react';

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' }
];

export const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/rutujadhav22',
    icon: Github
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rutuja-jadhav-151402357/?skipRedirect=true',
    icon: Linkedin
  },
  {
    label: 'Email',
    href: '#contact',
    icon: Mail
  }
];

export const skills = {
  Frontend: ['React', 'HTML', 'CSS', 'JavaScript', 'Tailwind', 'Angular'],
  Backend: ['Node.js', 'Express.js'],
  Database: ['MongoDB', 'MySQL'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Postman']
};

export const projects = [
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    summary: 'A secure HR workflow dashboard for employee records, attendance, and admin controls.',
    description:
      'Built a polished internal dashboard with authentication-ready architecture, intuitive CRUD flows, and data visualization for team operations.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/rutujadhav22',
    live: '#contact',
    accent: 'from-violet-500 to-cyan-400'
  },
  {
    id: 'credit-card-fraud-detection',
    title: 'Credit Card Fraud Detection',
    summary: 'An AI-focused analytics project that highlights suspicious transaction patterns and trends.',
    description:
      'Designed an analytical interface for fraud insights, combining model results, transaction filters, and a recruiter-friendly presentation of data science work.',
    tech: ['Python', 'Machine Learning', 'React', 'Charts'],
    github: 'https://github.com/rutujadhav22',
    live: '#contact',
    accent: 'from-sky-500 to-indigo-500'
  },
  {
    id: 'angular-project',
    title: 'Angular Project',
    summary: 'A structured Angular application with component-based architecture and responsive UI.',
    description:
      'Showcases modular frontend architecture, state-driven views, and a crisp layout that demonstrates solid SPA fundamentals.',
    tech: ['Angular', 'TypeScript', 'RxJS', 'Tailwind'],
    github: 'https://github.com/rutujadhav22',
    live: '#contact',
    accent: 'from-fuchsia-500 to-blue-500'
  },
  {
    id: 'ngo-awareness-website',
    title: 'NGO Awareness Website',
    summary: 'A mission-driven NGO awareness platform crafted during internship work.',
    description:
      'Focused on outreach storytelling, donation clarity, and responsive sections that support awareness campaigns and social impact communication.',
    tech: ['React', 'Tailwind', 'Backend API', 'Accessibility'],
    github: 'https://github.com/rutujadhav22',
    live: '#contact',
    accent: 'from-emerald-400 to-cyan-500'
  },
  {
    id: 'ai-assistant-project',
    title: 'AI Assistant Project',
    summary: 'A sleek assistant interface for prompt-driven productivity and automation ideas.',
    description:
      'Built to communicate modern AI product thinking with chat-style UX, context cards, and a visual language that feels premium and futuristic.',
    tech: ['React', 'AI', 'UX', 'API'],
    github: 'https://github.com/rutujadhav22',
    live: '#contact',
    accent: 'from-purple-500 to-sky-400'
  }
];

export const experience = [
  {
    title: 'InAmigos Foundation Internship',
    period: 'Web Development Internship',
    summary:
      'Contributed to NGO-focused web experiences, building an awareness webpage and supporting responsive section layouts, content flow, and deployment readiness.',
    points: [
      'Developed web pages for awareness and engagement campaigns.',
      'Collaborated on UI refinement and responsive implementation.',
      'Delivered polished sections that improved clarity and accessibility.'
    ]
  }
];

export const achievements = [
  {
    label: 'Certifications',
    value: 8,
    description: 'Relevant technical certificates and learning milestones'
  },
  {
    label: 'Internship Offer Letter',
    value: 1,
    description: 'Recognized internship opportunity and professional growth'
  },
  {
    label: 'Coding Wins',
    value: 12,
    description: 'Hackathons, challenges, and project milestones'
  }
];

export const typingWords = [
  'MERN Stack Development',
  'Responsive Web Apps',
  'AI & Data Analytics',
  'Premium UI Engineering'
];
