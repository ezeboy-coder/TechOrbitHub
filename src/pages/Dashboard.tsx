import { motion } from 'framer-motion'
import { Users, TrendingUp, DollarSign, Activity, Briefcase, Orbit } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { useAuth } from '@/hooks/useAuth'

export const Dashboard = () => {
  const { user } = useAuth()

  const stats = [
    { title: 'Total Partners', value: '124', change: '+12%', icon: <Users className="w-5 h-5" /> },
    { title: 'Active Projects', value: '8', change: '+2', icon: <Briefcase className="w-5 h-5" /> },
    { title: 'Revenue', value: '$45,231', change: '+8.2%', icon: <DollarSign className="w-5 h-5" /> },
    { title: 'Growth Rate', value: '23.5%', change: '+4.1%', icon: <TrendingUp className="w-5 h-5" /> },
  ]

  const recentActivity = [
    { id: '1', type: 'Partnership', description: 'New partnership agreement signed with TechCorp Solutions', time: '2 hours ago' },
    { id: '2', type: 'Project', description: 'Project "Cloud Migration" status updated to In Progress', time: '5 hours ago' },
    { id: '3', type: 'Meeting', description: 'Scheduled meeting with DataViz Pro team', time: '1 day ago' },
    { id: '4', type: 'Update', description: 'Profile information updated', time: '2 days ago' },
  ]

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.06),transparent_50%)]" />

      <div className="relative border-b border-white/[0.06] bg-dark-950/60 backdrop-blur-xl">
        <div className="container-custom py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-glow">
              <Orbit className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Welcome back, {user?.name || 'User'}
              </h1>
              <p className="text-dark-400 text-sm mt-0.5">Here&apos;s your business overview.</p>
            </div>
          </motion.div>
        </div>
      </div>

      <section className="py-8 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
              >
                <Card bordered className="h-full">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-dark-400 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-white mb-0.5">{stat.value}</p>
                      <p className="text-xs text-primary-400 font-medium">{stat.change}</p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400">
                      {stat.icon}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card bordered>
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-bold text-white">Recent Activity</h2>
                    <Activity className="w-5 h-5 text-primary-400" />
                  </div>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start pb-4 border-b border-white/[0.06] last:border-0 last:pb-0">
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 mr-3" />
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium">{activity.description}</p>
                          <p className="text-xs text-dark-500 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>

            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Card bordered>
                  <h2 className="text-lg font-bold text-white mb-5">Quick Actions</h2>
                  <div className="space-y-2">
                    {['Add New Partner', 'Create Project', 'Browse Marketplace', 'View Reports'].map((action, i) => (
                      <button
                        key={i}
                        className={`w-full px-4 py-3 rounded-xl text-left text-sm font-medium transition-all duration-200 ${
                          i === 0
                            ? 'bg-gradient-primary text-white hover:shadow-glow'
                            : 'bg-white/[0.03] border border-white/[0.06] text-dark-300 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        {action}
                      </button>
                    ))}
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
