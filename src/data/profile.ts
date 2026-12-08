export const profile = {
  name: 'Adekunle Akinyosoye',
  location: 'Lagos, Nigeria',
  tagline: 'Bridging Engineering, Technology and Creativity.',
  email: 'adekunlehenry04@gmail.com',
  phone: '+234 903 921 0309',
  phoneLink: 'tel:+2349039210309',
  whatsapp: 'https://wa.me/2349039210309',
  github: 'https://github.com/Adehex',
  linkedin: 'https://linkedin.com/in/adekunle-akinyosoye-901002320',
  cv: '/documents/adekunle-akinyosoye-engineering-cv.pdf',
  portrait: '/images/profile/adekunle-akinyosoye.webp',
};

export const disciplines = [
  {
    key: 'mechanical',
    name: 'Mechanical Engineering',
    href: '/mechanical-engineering',
    headline: 'Engineering Solutions for Real-World Challenges.',
    intro: 'Applying mechanical engineering principles, analytical thinking and practical experience to maintenance, equipment reliability, energy efficiency and mechanical systems.',
    summary: 'Keeping mechanical systems reliable through maintenance, diagnostics and energy analysis.',
    skills: ['Maintenance', 'Diagnostics', 'Energy efficiency'],
    services: ['Mechanical systems', 'Preventive and corrective maintenance', 'Automotive diagnostics', 'Equipment inspection', 'Fault diagnosis', 'Engineering documentation', 'Energy efficiency', 'Fleet maintenance', 'Basic computer-aided design'],
  },
  {
    key: 'software',
    name: 'Software Engineering',
    href: '/software-engineering',
    headline: 'Turning Ideas Into Digital Solutions.',
    intro: 'I build functional, responsive and user-focused digital products that solve real-world problems.',
    summary: 'Building responsive websites, applications and digital tools around real needs.',
    skills: ['Next.js', 'TypeScript', 'Node.js'],
    services: ['Website development', 'Web application development', 'Responsive frontend development', 'Backend development', 'Business automation', 'API integration', 'Digital product development'],
  },
  {
    key: 'design',
    name: 'Graphic Design',
    href: '/graphic-design',
    headline: 'Design That Communicates. Creativity That Connects.',
    intro: 'I create visual identities and design experiences that help businesses communicate their values and connect with their audiences.',
    summary: 'Helping businesses communicate clearly through visual identity, print and digital design.',
    skills: ['Visual identity', 'Marketing materials', 'Digital design'],
    services: ['Brand identity design', 'Logo design', 'Marketing materials', 'Social media graphics', 'Corporate stationery', 'Digital advertising design', 'UI/UX design'],
  },
] as const;

export type Discipline = (typeof disciplines)[number];
export type Category = Discipline['key'];

export const skillGroups = [
  { title: 'Engineering and Operations', items: ['Autodesk Fusion 360 (Basic)', 'Microsoft Excel', 'Technical documentation', 'Equipment performance monitoring', 'Automotive diagnostics', 'Maintenance planning', 'Systems analysis', 'Engineering drawing interpretation'] },
  { title: 'Software Development', items: ['HTML and CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'] },
  { title: 'Design and Productivity', items: ['UI/UX design', 'Digital branding', 'Microsoft Excel', 'PowerPoint'] },
];

export const softwareStack = [
  { title: 'Frontend', items: skillGroups[1].items.slice(0, 6) },
  { title: 'Backend', items: ['Node.js', 'Express.js'] },
  { title: 'Database', items: ['MongoDB'] },
];

export const experience = [
  {
    company: 'Greater Washington Limited',
    role: 'Fleet Operation & Commercial',
    period: 'December 2025 – Present',
    duties: ['Track fleet maintenance and vehicle service schedules.', 'Monitor mechanical updates and operational readiness.', 'Evaluate vehicle performance and maintenance records.', 'Reconcile commercial accounts.', 'Support internal and external audit preparation.'],
  },
  {
    company: 'Ogun State Property and Investment Corporation',
    role: 'Mechanical Engineer',
    period: 'January 2023 – May 2023',
    duties: ['Assist with site supervision and monitor mechanical installations.', 'Conduct routine facility inspections and identify maintenance requirements.', 'Support engineering project documentation.', 'Collaborate with engineers and project managers.'],
  },
  {
    company: 'Akeens Auto Workshop',
    role: 'Maintenance and Repair Engineer',
    period: 'February 2022 – December 2022',
    duties: ['Support preventive and predictive vehicle maintenance.', 'Carry out automotive diagnostics and identify mechanical faults.', 'Support vehicle repairs and perform post-repair quality control inspections.'],
  },
];

export const education = {
  school: 'Olabisi Onabanjo University',
  location: 'Ogun State, Nigeria',
  degree: 'Bachelor of Engineering in Mechanical Engineering',
  graduation: 'January 2024',
};
