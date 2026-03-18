import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Building2, UserPlus, Orbit } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'

export const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', company: '' })
  const [isLoading, setIsLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await register(formData.email, formData.password, formData.name)
      navigate('/dashboard')
    } catch (error) {
      console.error('Registration error:', error)
      alert('Registration failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-primary-500/10 rounded-full blur-[128px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2.5 mb-6 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
              <Orbit className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white">Tech</span>
              <span className="text-gradient-static">Orbit</span>
              <span className="text-white">Hub</span>
            </span>
          </Link>
          <h2 className="text-2xl font-bold text-white">Create your account</h2>
          <p className="mt-2 text-dark-400 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>

        <Card gradient bordered>
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Full name" name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} required icon={<User className="w-4 h-4" />} />
            <Input label="Email address" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required icon={<Mail className="w-4 h-4" />} />
            <Input label="Company name" name="company" type="text" value={formData.company} onChange={handleChange} icon={<Building2 className="w-4 h-4" />} />
            <Input label="Password" name="password" type="password" autoComplete="new-password" value={formData.password} onChange={handleChange} required icon={<Lock className="w-4 h-4" />} />
            <div className="text-xs text-dark-400">
              By creating an account, you agree to our{' '}
              <a href="/terms" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">Terms of Service</a>{' '}and{' '}
              <a href="/privacy" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">Privacy Policy</a>.
            </div>
            <Button type="submit" variant="gradient" className="w-full" isLoading={isLoading}>
              <UserPlus className="w-4 h-4 mr-2" />
              Create account
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  )
}
