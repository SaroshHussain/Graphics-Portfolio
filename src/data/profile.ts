import {
  FaBehance,
  FaDribbble,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
} from 'react-icons/fa'
import type { IconType } from 'react-icons'

export type ProfileSocial = {
  label: string
  href: string
  icon: IconType
}

export const profile = {
  name: 'Sarosh Hussain',
  location: 'Pakistan',
  title: 'Software Engineering Graduate and Graphic Designer',
  rotatingTitles: [
    'Graphic Designer',
    'Brand Identity Designer',
    'Logo Designer',
    'Print Designer',
    'UI/UX Designer',
    'Visual Storyteller',
    'Creative Thinker',
  ],
  shortSummary:
    'I craft visual systems and digital products that blend storytelling, strategy, and polished execution for modern brands.',
  objective:
    'Creative designer with nearly 2 years of experience in social media content, branding materials, marketing creatives, and basic video editing for international clients.',
  contact: {
    email: 'hsarosh569@gmail.com',
    phone: '03010100623',
    portfolioUrl: 'https://hsarosh.vercel.app/',
  },
  social: [
    { label: 'Email', href: 'mailto:hsarosh569@gmail.com', icon: FaEnvelope },
    { label: 'Behance', href: 'https://www.behance.net/', icon: FaBehance },
    { label: 'Dribbble', href: 'https://dribbble.com/', icon: FaDribbble },
    { label: 'GitHub', href: 'https://github.com/', icon: FaGithub },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: FaLinkedinIn },
  ] satisfies ProfileSocial[],
}

export const education = [
  {
    degree: 'Bachelors in Software Engineering',
    institution: 'Air University',
    year: '2024',
    details:
      'Built an interdisciplinary foundation in software engineering, user-centered design, and frontend development.',
  },
]

export const experience = [
  {
    role: 'Freelance Graphic Designer',
    period: '2022 - Present',
    summary:
      'Collaborate with international clients on social media campaigns, branding systems, and marketing visuals with measurable engagement impact.',
  },
  {
    role: 'Graphic Design Intern',
    company: 'IGH Consultants',
    period: 'Jan 2024 - Jun 2024',
    summary:
      'Produced social creatives and brand assets for campaign launches and business communication materials in a remote team environment.',
  },
]

export const certifications: string[] = []

export const skills = {
  programming: ['JavaScript', 'TypeScript'],
  frontend: ['React', 'Responsive Design', 'Component Architecture'],
  graphicDesign: [
    'UI/UX Design',
    'Social Media Design',
    'Branding',
    'Visual Design',
    'Wireframing',
    'Prototyping',
  ],
  tools: ['Figma', 'Canva', 'Miro'],
  software: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe Creative Suite'],
}

export const services = [
  {
    title: 'Brand Identity Design',
    description:
      'Identity systems, logos, and brand guidelines built for consistency and memorable positioning.',
  },
  {
    title: 'Social Media Campaign Design',
    description:
      'Content systems and campaign visuals optimized for performance and cohesive storytelling.',
  },
  {
    title: 'UI/UX and Frontend Design',
    description:
      'Interface design and implementation support for modern, high-conversion digital experiences.',
  },
]

export const projectHighlights = [
  {
    title: 'Bachat (Price Watch)',
    description:
      'Frontend and UX-focused product that uses reusable React components, responsive layouts, and structured interface design.',
    technologies: ['React', 'TypeScript', 'Figma'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    title: 'StudyNest',
    description:
      'UI/UX case study for a mobile e-learning app with 12+ screens, clear user flows, and a scalable design system.',
    technologies: ['Figma', 'Prototyping', 'UX Research'],
    githubUrl: '',
    liveUrl: '',
  },
]
