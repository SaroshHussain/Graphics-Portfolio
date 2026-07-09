import {
  FaBehance,
  FaDribbble,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa'
import type { IconType } from 'react-icons'

export type SocialLink = {
  name: string
  href: string
  icon: IconType
}

export const heroData = {
  name: 'Your Name',
  role: 'Frontend Developer & UI/UX Designer',
  tagline:
    'I design polished digital experiences that blend visual storytelling with performant, scalable frontend engineering.',
  ctas: [
    { label: 'View Projects', href: '#projects', variant: 'primary' as const },
    { label: 'Contact Me', href: '#contact', variant: 'secondary' as const },
  ],
  socialLinks: [
    { name: 'GitHub', href: 'https://github.com/', icon: FaGithub },
    { name: 'LinkedIn', href: 'https://linkedin.com/', icon: FaLinkedinIn },
    { name: 'Dribbble', href: 'https://dribbble.com/', icon: FaDribbble },
    { name: 'Behance', href: 'https://behance.net/', icon: FaBehance },
    { name: 'Instagram', href: 'https://instagram.com/', icon: FaInstagram },
  ] satisfies SocialLink[],
}
