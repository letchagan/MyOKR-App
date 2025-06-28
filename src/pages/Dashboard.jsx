
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Target, TrendingUp, Users, Calendar, Plus, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';

function Dashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [stats, setStats] = useState({
    totalOKRs: 12,
    completedOKRs: 8,
    inProgressOKRs: 4,
    teamMembers: 24
  });

  const [recentOKRs, setRecentOKRs] = useState([
    {
      id: 1,
      title: 'Increase user engagement by 25%',
      progress: 75,
      dueDate: '2024-03-15',
      team: 'Product Team',
      status: 'on-track'
    },
    {
      id: 2,
      title: 'Launch mobile app MVP',
      progress: 60,
      dueDate: '2024-02-28',
      team: 'Engineering',
      status: 'at-risk'
    },
    {
      id: 3,
      title: 'Reduce customer churn to 5%',
      progress: 90,
      dueDate: '2024-01-30',
      team: 'Customer Success',
      status: 'on-track'
    }
  ]);

  const handleCreateOKR = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <>
      <Helmet>
        <title>Dashboard - MyOKR</title>
        <meta name="description" content="Overview of your organization's OKRs, progress, and team performance." />
      </Helmet>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Welcome back, {user?.name}!</h1>
              <p className="text-white/70 mt-2">Here's what's happening with your OKRs today.</p>
            </div>
            <Button
              onClick={handleCreateOKR}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create OKR
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { title: 'Total OKRs', value: stats.totalOKRs, icon: Target, color: 'from-blue-500 to-cyan-500' },
            { title: 'Completed', value: stats.completedOKRs, icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
            { title: 'In Progress', value: stats.inProgressOKRs, icon: Calendar, color: 'from-yellow-500 to-orange-500' },
            { title: 'Team Members', value: stats.teamMembers, icon: Users, color: 'from-purple-500 to-pink-500' }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
              className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 overflow-hidden"
        >
          <div className="p-6 border-b border-white/20">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">Recent OKRs</h2>
              <Button variant="ghost" className="text-white/70 hover:text-white hover:bg-white/10">
                View All
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
          
          <div className="divide-y divide-white/10">
            {recentOKRs.map((okr, index) => (
              <motion.div
                key={okr.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="p-6 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-white font-medium mb-2">{okr.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-white/70">
                      <span>{okr.team}</span>
                      <span>Due: {new Date(okr.dueDate).toLocaleDateString()}</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        okr.status === 'on-track' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {okr.status === 'on-track' ? 'On Track' : 'At Risk'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-white font-medium">{okr.progress}%</p>
                      <div className="w-24 h-2 bg-white/20 rounded-full mt-1">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${okr.progress}%` }}
                          transition={{ duration: 1, delay: 0.5 + 0.1 * index }}
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                        />
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/50" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default Dashboard;
