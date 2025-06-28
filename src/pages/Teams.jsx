import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Users, Plus, Search, Building, Target, TrendingUp, Mail, Phone, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useData } from '@/contexts/DataContext';
import TeamMemberTooltip from '@/components/TeamMemberTooltip';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';

function Teams() {
  const { toast } = useToast();
  const { teams, departments, okrs } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedTeam, setSelectedTeam] = useState(null);

  const filteredTeams = teams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         team.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || team.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const handleCreateTeam = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const handleContactMember = (member) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      description: `Contacting ${member.name}...`,
    });
  };

  return (
    <>
      <Helmet>
        <title>Teams - MyOKR</title>
        <meta name="description" content="Manage teams, departments, and organizational structure for OKR alignment." />
      </Helmet>
      
      <Dialog onOpenChange={(isOpen) => !isOpen && setSelectedTeam(null)}>
        <div className="space-y-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            aria-labelledby="teams-heading"
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div>
              <h1 id="teams-heading" className="text-3xl font-bold text-white">Teams & Organization</h1>
              <p className="text-white/70 mt-2">Manage your organizational structure and team alignment</p>
            </div>
            <Button
              onClick={handleCreateTeam}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Team
            </Button>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <div className="relative flex-1">
              <label htmlFor="search-teams" className="sr-only">Search teams</label>
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" aria-hidden="true" />
              <input
                type="search"
                id="search-teams"
                placeholder="Search teams..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="department-filter" className="sr-only">Filter by department</label>
              <Building className="w-5 h-5 text-white/50" aria-hidden="true" />
              <select
                id="department-filter"
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Departments</option>
                {departments.map(dept => (
                  <option key={dept.id} value={dept.name}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            aria-labelledby="team-grid-heading"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            <h2 id="team-grid-heading" className="sr-only">Teams List</h2>
            <AnimatePresence>
              {filteredTeams.map((team, index) => (
                <DialogTrigger asChild key={team.id} onClick={() => setSelectedTeam(team)}>
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ scale: 1.03, y: -5 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 text-left overflow-hidden hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                    aria-label={`View details for ${team.name}`}
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shrink-0">
                            <Users className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-white">{team.name}</h3>
                            <p className="text-purple-300 text-sm">{team.department}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-white">{team.completionRate}%</p>
                          <p className="text-xs text-white/70">Completion</p>
                        </div>
                      </div>
                      <p className="text-white/70 mb-6 text-sm">{team.description}</p>
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="text-center">
                          <p className="text-xl font-bold text-white">{team.memberCount}</p>
                          <p className="text-xs text-white/70">Members</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xl font-bold text-white">{team.activeOKRs}</p>
                          <p className="text-xs text-white/70">Active OKRs</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-white/70">Team Members</span>
                        <div className="flex -space-x-3">
                          {team.members.slice(0, 4).map((member) => (
                            <TeamMemberTooltip key={member.id} member={member}>
                              <img
                                src={member.avatar}
                                alt={member.name}
                                className="w-8 h-8 rounded-full border-2 border-slate-700"
                              />
                            </TeamMemberTooltip>
                          ))}
                          {team.members.length > 4 && (
                            <div className="w-8 h-8 rounded-full bg-slate-600 border-2 border-slate-700 flex items-center justify-center">
                              <span className="text-xs text-white">+{team.members.length - 4}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                </DialogTrigger>
              ))}
            </AnimatePresence>
          </motion.section>

          {filteredTeams.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <Users className="w-16 h-16 text-white/30 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white/70 mb-2">No teams found</h3>
              <p className="text-white/50">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>

        <AnimatePresence>
          {selectedTeam && (
            <DialogContent className="bg-white/10 backdrop-blur-xl border border-white/20 text-white max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-white">{selectedTeam.name}</DialogTitle>
                <DialogDescription className="text-purple-300">{selectedTeam.department}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-4">
                <p className="text-white/80">{selectedTeam.description}</p>
                
                <section aria-labelledby="team-lead-heading">
                  <h3 id="team-lead-heading" className="text-lg font-semibold text-white mb-3">Team Lead</h3>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-4">
                      <img src={selectedTeam.lead.avatar} alt={selectedTeam.lead.name} className="w-12 h-12 rounded-full" />
                      <div>
                        <p className="font-bold text-white">{selectedTeam.lead.name}</p>
                        <p className="text-sm text-white/70">{selectedTeam.lead.email}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" aria-label={`Email ${selectedTeam.lead.name}`} onClick={() => handleContactMember(selectedTeam.lead)} className="text-white/70 hover:text-white hover:bg-white/10"> <Mail className="w-5 h-5" /></Button>
                      <Button variant="ghost" size="icon" aria-label={`Call ${selectedTeam.lead.name}`} onClick={() => handleContactMember(selectedTeam.lead)} className="text-white/70 hover:text-white hover:bg-white/10"> <Phone className="w-5 h-5" /></Button>
                    </div>
                  </div>
                </section>
                
                <section aria-labelledby="team-members-heading">
                  <h3 id="team-members-heading" className="text-lg font-semibold text-white mb-3">Members ({selectedTeam.members.length})</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedTeam.members.map(member => (
                      <div key={member.id} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                        <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full" />
                        <div>
                          <p className="font-medium text-white">{member.name}</p>
                          <p className="text-sm text-white/70">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section aria-labelledby="team-okrs-heading">
                  <h3 id="team-okrs-heading" className="text-lg font-semibold text-white mb-3">Active OKRs</h3>
                   <div className="space-y-4">
                    {okrs.filter(okr => okr.teamId === selectedTeam.id).map(okr => (
                      <div key={okr.id} className="p-4 bg-white/5 rounded-lg">
                        <p className="font-medium text-white mb-2">{okr.title}</p>
                        <Progress value={okr.progress} className="h-2 bg-slate-700" />
                        <p className="text-right text-xs text-white/70 mt-1">{okr.progress}% complete</p>
                      </div>
                    ))}
                   </div>
                </section>
              </div>
            </DialogContent>
          )}
        </AnimatePresence>
      </Dialog>
    </>
  );
}

export default Teams;