export const sections = {
  about: { title: 'About Me', description: 'Java backend engineering and technical leadership across distributed systems, payment processing and cloud infrastructure.' },
  experience: { title: 'Professional Experience', description: 'Employer, role and engagement details are pending.' },
  expertise: { title: 'Technical Expertise', description: 'Technologies used across backend development, infrastructure and AI engineering.' },
  projects: { title: 'Engineering Projects', description: 'A portfolio roadmap for backend systems and engineering labs.' },
  'system-design': { title: 'System Design', description: 'System design writeups are pending.' },
  'case-studies': { title: 'Engineering Case Studies', description: 'Architecture case studies are pending.' },
  blog: { title: 'Technical Blog', description: 'Technical articles are pending.' },
  knowledge: { title: 'Engineering Knowledge Base', description: 'Engineering reference articles are pending.' },
  api: { title: 'API Playground', description: 'OpenAPI documentation and Postman collections are pending.' },
  resume: { title: 'Résumé', description: 'The résumé PDF is pending.' },
  contact: { title: 'Contact', description: 'Email, GitHub and LinkedIn details are pending.' },
};

export const href = (path = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
