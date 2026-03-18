import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, User, LogOut, BookOpen, Orbit } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/hooks/useAuth'
import { NAV_LINKS } from '@/utils/constants'
import { Button } from '@/components/ui/Button'

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-dark-950/70 backdrop-blur-2xl border-b border-white/[0.06]">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-18">
          <Link to="/" className="flex items-center space-x-2.5 group">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow"
            >
              <Orbit className="w-5 h-5 text-white" />
            </motion.div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white">Tech</span>
              <span className="text-gradient-static">Orbit</span>
              <span className="text-white">Hub</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-0.5">
            {NAV_LINKS.slice(0, 6).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-primary-500/15 text-primary-400'
                    : 'text-dark-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-2">
            <Link to="/blog">
              <Button
                variant={isActive('/blog') ? 'primary' : 'ghost'}
                size="sm"
              >
                <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                Blog
              </Button>
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg text-dark-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">{user?.name}</span>
                </Link>
                <Button variant="outline" size="sm" onClick={logout}>
                  <LogOut className="w-3.5 h-3.5 mr-1.5" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="gradient" size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-dark-400 hover:text-white p-2 rounded-lg hover:bg-white/[0.04] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-white/[0.06] mt-2"
            >
              <div className="py-4 space-y-0.5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive(link.path)
                        ? 'bg-primary-500/15 text-primary-400'
                        : 'text-dark-400 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-white/[0.06] space-y-2 px-4">
                  {isAuthenticated ? (
                    <>
                      <Link
                        to="/dashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2.5 rounded-lg text-sm font-medium text-dark-400 hover:text-white hover:bg-white/[0.04] transition-colors"
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={() => {
                          logout()
                          setMobileMenuOpen(false)
                        }}
                        className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-dark-400 hover:text-white hover:bg-white/[0.04] transition-colors"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-2.5 rounded-lg text-sm font-medium text-dark-400 hover:text-white hover:bg-white/[0.04] transition-colors"
                      >
                        Sign in
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-center px-4 py-2.5 rounded-lg text-sm font-medium bg-gradient-primary text-white hover:shadow-glow transition-all"
                      >
                        Get Started
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
