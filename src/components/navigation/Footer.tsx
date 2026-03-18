import { Link } from 'react-router-dom'
import { Twitter, Linkedin, Github, Orbit } from 'lucide-react'
import { FOOTER_LINKS, SOCIAL_LINKS } from '@/utils/constants'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950 to-dark-950/80" />
      <div className="container-custom py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2.5 mb-5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center group-hover:shadow-glow transition-shadow duration-300">
                <Orbit className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                <span className="text-white">Tech</span>
                <span className="text-gradient-static">Orbit</span>
                <span className="text-white">Hub</span>
              </span>
            </Link>
            <p className="text-dark-400 mb-6 max-w-sm leading-relaxed text-[15px]">
              Empowering businesses with cutting-edge technology solutions,
              AI innovation, and digital transformation to scale and thrive.
            </p>
            <div className="flex space-x-3">
              {[
                { href: SOCIAL_LINKS.twitter, icon: <Twitter className="w-4 h-4" /> },
                { href: SOCIAL_LINKS.linkedin, icon: <Linkedin className="w-4 h-4" /> },
                { href: SOCIAL_LINKS.github, icon: <Github className="w-4 h-4" /> },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-dark-400 hover:text-primary-400 hover:border-primary-500/30 hover:bg-primary-500/10 transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-400 hover:text-primary-400 transition-colors duration-200 text-[15px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Solutions</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.solutions.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-400 hover:text-primary-400 transition-colors duration-200 text-[15px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Resources</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-400 hover:text-primary-400 transition-colors duration-200 text-[15px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center">
          <p className="text-dark-500 text-sm">
            &copy; {currentYear} TechOrbitHub. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {FOOTER_LINKS.legal.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-dark-500 hover:text-primary-400 text-sm transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
