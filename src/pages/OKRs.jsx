
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Plus, Search, Filter, Target, Calendar, Users, TrendingUp, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

function OKRs() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [okrs, setOkrs] = useState([
    {
      id: 1,
      title: 'Increase Monthly Active Users',
      description: 'Grow our user base by implementing new features and improving user experience',
      progress: 75,
      status: 'on-track',
      dueDate: '2024-03-31',
      owner: 'Product Team',
      keyResults: [
        { id: 1, title: 'Launch 3 new features', progress: 66, target: 3, current: 2 },
        { id: 2, title: 'Achieve 25% user growth', progress: 80, target: 25, current: 20 },
        { id: 3, title: 'Reduce churn rate to 5%', progress: 90, target: 5, current: 5.5 }
      ]
    },
    {
      id: 2,
      title: 'Improve Customer Satisfaction',
      description: 'Enhance customer support and product quality to boost satisfaction scores',
      progress: 60,
      status: 'at-risk',
      dueDate: '2024-02-28',
      owner: 'Customer Success',
      keyResults: [
        { id: 4, title: 'Achieve NPS score of 70', progress: 50, target: 70, current: 55 },
        { id: 5, title: 'Reduce response time to 2 hours', progress: 70, target: 2, current: 3 },
        { id: 6, title: 'Implement 5 customer feedback features', progress: 60, target: 5, current: 3 }
      ]
    },
    {
      id: 3,
      title: 'Expand Market Presence',
      description: 'Enter new markets and establish partnerships to grow business reach',
      progress: 45,
      status: 'behind',
      dueDate: '2024-04-15',
      owner: 'Sales Team',
      keyResults: [
        { id: 7, title: 'Enter 3 new geographic markets', progress: 33, target: 3, current: 1 },
        { id: 8, title: 'Establish 10 strategic partnerships', progress: 50, target: 10, current: 5 },
        { id: 9, title: 'Increase revenue by 30%', progress: 40, target: 30, current: 12 }
      ]
    }
  ]);

  const filteredOKRs = okrs.filter(okr => {
    const matchesSearch = okr.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         okr.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || okr.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'on-track': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'at-risk': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'behind': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const handleCreateOKR = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const handleEditOKR = (id) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const handleDeleteOKR = (id) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <>
      <Helmet>
        <title>OKRs - MyOKR</title>
        <meta name="description" content="Manage and track your organization's objectives and key results." />
      </Helmet>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-white">OKRs Management</h1>
            <p className="text-white/70 mt-2">Track and manage your objectives and key results</p>
          </div>
          <Button
            onClick={handleCreateOKR}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create OKR
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
            <input
              type="text"
              placeholder="Search OKRs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-white/50" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="on-track">On Track</option>
              <option value="at-risk">At Risk</option>
              <option value="behind">Behind</option>
            </select>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          <AnimatePresence>
            {filteredOKRs.map((okr, index) => (
              <motion.div
                key={okr.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 overflow-hidden hover:bg-white/15 transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Target className="w-5 h-5 text-purple-400" />
                        <h3 className="text-xl font-semibold text-white">{okr.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(okr.status)}`}>
                          {okr.status.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                      <p className="text-white/70 mb-4">{okr.description}</p>
                      
                      <div className="flex items-center gap-6 text-sm text-white/60">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{okr.owner}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Due: {new Date(okr.dueDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          <span>{okr.progress}% Complete</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 ml-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditOKR(okr.id)}
                        className="text-white/70 hover:text-white hover:bg-white/10"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteOKR(okr.id)}
                        className="text-white/70 hover:text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-white/70">Overall Progress</span>
                      <span className="text-sm font-medium text-white">{okr.progress}%</span>
                    </div>
                    <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${okr.progress}%` }}
                        transition={{ duration: 1, delay: 0.5 + 0.1 * index }}
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-white/80">Key Results</h4>
                    {okr.keyResults.map((kr, krIndex) => (
                      <motion.div
                        key={kr.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.7 + 0.1 * krIndex }}
                        className="bg-white/5 rounded-lg p-4"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-white">{kr.title}</span>
                          <span className="text-sm text-white/70">{kr.current}/{kr.target}</span>
                        </div>
                        <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${kr.progress}%` }}
                            transition={{ duration: 0.8, delay: 1 + 0.1 * krIndex }}
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredOKRs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Target className="w-16 h-16 text-white/30 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-white/70 mb-2">No OKRs found</h3>
            <p className="text-white/50">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </div>
    </>
  );
}

export default OKRs;
