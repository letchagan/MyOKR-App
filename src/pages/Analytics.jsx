
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { BarChart3, TrendingUp, Target, Users, Calendar, Download, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

function Analytics() {
  const { toast } = useToast();
  const [timeRange, setTimeRange] = useState('quarter');

  const metrics = [
    { title: 'OKR Completion Rate', value: '78%', change: '+12%', trend: 'up', color: 'from-green-500 to-emerald-500' },
    { title: 'Average Progress', value: '65%', change: '+8%', trend: 'up', color: 'from-blue-500 to-cyan-500' },
    { title: 'Teams on Track', value: '85%', change: '+5%', trend: 'up', color: 'from-purple-500 to-pink-500' },
    { title: 'Overdue OKRs', value: '12%', change: '-3%', trend: 'down', color: 'from-red-500 to-orange-500' }
  ];

  const departmentData = [
    { name: 'Engineering', completion: 85, total: 24, completed: 20 },
    { name: 'Product', completion: 92, total: 13, completed: 12 },
    { name: 'Sales', completion: 67, total: 18, completed: 12 },
    { name: 'Marketing', completion: 78, total: 16, completed: 12 },
    { name: 'Operations', completion: 71, total: 14, completed: 10 }
  ];

  const progressTrend = [
    { month: 'Jan', value: 45 },
    { month: 'Feb', value: 52 },
    { month: 'Mar', value: 58 },
    { month: 'Apr', value: 65 },
    { month: 'May', value: 71 },
    { month: 'Jun', value: 78 }
  ];

  const handleExportData = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <>
      <Helmet>
        <title>Analytics - MyOKR</title>
        <meta name="description" content="Analyze OKR performance, track progress trends, and gain insights into organizational alignment." />
      </Helmet>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-white">Analytics & Insights</h1>
            <p className="text-white/70 mt-2">Track performance and gain insights into your OKR progress</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-white/50" />
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
            <Button
              onClick={handleExportData}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
              className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${metric.color} rounded-lg flex items-center justify-center`}>
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                  metric.trend === 'up' 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  <TrendingUp className={`w-3 h-3 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                  {metric.change}
                </div>
              </div>
              <div>
                <p className="text-white/70 text-sm font-medium">{metric.title}</p>
                <p className="text-3xl font-bold text-white mt-1">{metric.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Department Performance</h2>
              <Filter className="w-5 h-5 text-white/50" />
            </div>
            
            <div className="space-y-4">
              {departmentData.map((dept, index) => (
                <motion.div
                  key={dept.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + 0.1 * index }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">{dept.name}</span>
                    <div className="text-right">
                      <span className="text-white font-bold">{dept.completion}%</span>
                      <span className="text-white/70 text-sm ml-2">({dept.completed}/{dept.total})</span>
                    </div>
                  </div>
                  <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${dept.completion}%` }}
                      transition={{ duration: 1, delay: 0.7 + 0.1 * index }}
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Progress Trend</h2>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-end justify-between h-40">
                {progressTrend.map((point, index) => (
                  <motion.div
                    key={point.month}
                    initial={{ height: 0 }}
                    animate={{ height: `${(point.value / 100) * 160}px` }}
                    transition={{ duration: 0.8, delay: 0.8 + 0.1 * index }}
                    className="flex flex-col items-center"
                  >
                    <div className="bg-gradient-to-t from-purple-500 to-pink-500 rounded-t-lg w-8 mb-2 relative">
                      <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-white font-medium">
                        {point.value}%
                      </span>
                    </div>
                    <span className="text-xs text-white/70">{point.month}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Key Insights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.6 }}
              className="bg-white/5 rounded-lg p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <Target className="w-6 h-6 text-green-400" />
                <h3 className="text-white font-medium">Top Performer</h3>
              </div>
              <p className="text-white/70 text-sm mb-2">Product Team leads with 92% completion rate</p>
              <p className="text-green-400 text-xs">+15% improvement from last quarter</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.7 }}
              className="bg-white/5 rounded-lg p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-6 h-6 text-yellow-400" />
                <h3 className="text-white font-medium">Needs Attention</h3>
              </div>
              <p className="text-white/70 text-sm mb-2">Sales Team requires support to meet Q1 targets</p>
              <p className="text-yellow-400 text-xs">3 OKRs behind schedule</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.8 }}
              className="bg-white/5 rounded-lg p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="w-6 h-6 text-purple-400" />
                <h3 className="text-white font-medium">Overall Trend</h3>
              </div>
              <p className="text-white/70 text-sm mb-2">Organization showing consistent improvement</p>
              <p className="text-purple-400 text-xs">+12% completion rate increase</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default Analytics;
