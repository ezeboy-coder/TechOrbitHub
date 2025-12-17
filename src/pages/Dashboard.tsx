import { motion } from 'framer-motion'
import { Users, TrendingUp, DollarSign, Activity, Briefcase, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { useAuth } from '@/hooks/useAuth'

export const Dashboard = () => {
  const { user } = useAuth()

  const stats = [
    {
      title: 'Total Partners',
      value: '124',
      change: '+12%',
      icon: <Users className="w-6 h-6" />,
      gradient: 'from-primary-500/20 to-primary-600/10',
      textColor: 'text-primary-400',
    },
    {
      title: 'Active Projects',
      value: '8',
      change: '+2',
      icon: <Briefcase className="w-6 h-6" />,
      gradient: 'from-accent-500/20 to-accent-600/10',
      textColor: 'text-accent-400',
    },
    {
      title: 'Revenue',
      value: '$45,231',
      change: '+8.2%',
      icon: <DollarSign className="w-6 h-6" />,
      gradient: 'from-primary-500/20 to-accent-500/20',
      textColor: 'text-primary-400',
    },
    {
      title: 'Growth Rate',
      value: '23.5%',
      change: '+4.1%',
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: 'from-accent-500/20 to-primary-500/20',
      textColor: 'text-accent-400',
    },
  ]

  const recentActivity = [
    {
      id: '1',
      type: 'Partnership',
      description: 'New partnership agreement signed with TechCorp Solutions',
      time: '2 hours ago',
    },
    {
      id: '2',
      type: 'Project',
      description: 'Project "Cloud Migration" status updated to In Progress',
      time: '5 hours ago',
    },
    {
      id: '3',
      type: 'Meeting',
      description: 'Scheduled meeting with DataViz Pro team',
      time: '1 day ago',
    },
    {
      id: '4',
      type: 'Update',
      description: 'Profile information updated',
      time: '2 days ago',
    },
  ]

  return (
    <div className="min-h-screen relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(20,184,166,0.1),transparent_50%)]" />
      
      {/* Header */}
      <div className="relative border-b border-dark-800/50 glass">
        <div className="container-custom py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">
                Welcome back, {user?.name || 'User'}!
              </h1>
              <p className="text-dark-400 mt-1">Here's what's happening with your business today.</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Grid */}
      <section className="py-8 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover glow gradient bordered className="h-full">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-dark-400 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                      <p className="text-sm text-primary-400 font-medium">{stat.change}</p>
                    </div>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center ${stat.textColor}`}>
                      {stat.icon}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Activity */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card gradient bordered>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">Recent Activity</h2>
                    <Activity className="w-6 h-6 text-primary-400" />
                  </div>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-start pb-4 border-b border-dark-800/50 last:border-0 last:pb-0"
                      >
                        <div className="w-2 h-2 bg-gradient-primary rounded-full mt-2 mr-4 shadow-glow" />
                        <div className="flex-1">
                          <p className="text-white font-medium">{activity.description}</p>
                          <p className="text-sm text-dark-400 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card gradient bordered>
                  <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
                  <div className="space-y-3">
                    <button className="w-full px-4 py-3 bg-gradient-primary text-white rounded-xl hover:shadow-glow transition-all duration-300 text-left font-medium hover:scale-105">
                      Add New Partner
                    </button>
                    <button className="w-full px-4 py-3 glass border-2 border-primary-500/30 text-primary-400 rounded-xl hover:bg-primary-500/10 transition-all duration-300 text-left font-medium hover:scale-105">
                      Create Project
                    </button>
                    <button className="w-full px-4 py-3 glass border border-dark-800/50 text-dark-300 rounded-xl hover:bg-dark-800/50 hover:text-white transition-all duration-300 text-left font-medium hover:scale-105">
                      Browse Marketplace
                    </button>
                    <button className="w-full px-4 py-3 glass border border-dark-800/50 text-dark-300 rounded-xl hover:bg-dark-800/50 hover:text-white transition-all duration-300 text-left font-medium hover:scale-105">
                      View Reports
                    </button>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
