// Navigation links
export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Industries', path: '/industries' },
  { label: 'Marketplace', path: '/marketplace' },
  { label: 'Partners', path: '/partners' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Blog', path: '/blog' },
  { label: 'Case Studies', path: '/case-studies' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
] as const

// Footer links
export const FOOTER_LINKS = {
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Partners', path: '/partners' },
    { label: 'Contact', path: '/contact' },
  ],
  solutions: [
    { label: 'Services', path: '/services' },
    { label: 'Solutions', path: '/solutions' },
    { label: 'Industries', path: '/industries' },
    { label: 'Case Studies', path: '/case-studies' },
  ],
  resources: [
    { label: 'Blog', path: '/blog' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Documentation', path: '/docs' },
    { label: 'Support', path: '/support' },
  ],
  legal: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
    { label: 'Cookie Policy', path: '/cookies' },
  ],
} as const

// Social links
export const SOCIAL_LINKS = {
  twitter: 'https://twitter.com/firmbridge',
  linkedin: 'https://linkedin.com/company/firmbridge',
  facebook: 'https://facebook.com/firmbridge',
  github: 'https://github.com/firmbridge',
} as const

