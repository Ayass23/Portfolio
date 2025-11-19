import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';

export const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/andreas-margono',
    icon: FaLinkedin,
    color: '#0A66C2'
  },
  {
    name: 'GitHub',
    url: 'https://github.com/andreasmargono',
    icon: FaGithub,
    color: '#222222'
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/andreasmargono',
    icon: FaInstagram,
    color: '#E4405F'
  },
  {
    name: 'Email',
    url: 'mailto:andreasmargono.23@gmail.com',
    icon: HiMail,
    color: '#EA4335'
  }
];

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Experiences', href: '/experiences' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' }
];
