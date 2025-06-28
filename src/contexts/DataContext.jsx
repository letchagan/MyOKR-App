import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [okrs, setOkrs] = useState([]);
  const [teams, setTeams] = useState([]);
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = () => {
    const mockDepartments = [
      { id: '1', name: 'Engineering', description: 'Software development and technical operations' },
      { id: '2', name: 'Product', description: 'Defines product roadmap and strategic initiatives' },
      { id: '3', name: 'Operations', description: 'Ensures customer satisfaction and retention' },
      { id: '4', name: 'Sales', description: 'Revenue generation and client relationships' },
      { id: '5', name: 'Marketing', description: 'Brand promotion and customer acquisition' },
    ];

    const mockTeams = [
       {
        id: 1,
        name: 'Frontend Development',
        department: 'Engineering',
        description: 'Responsible for user interface and user experience development.',
        memberCount: 8,
        activeOKRs: 5,
        completionRate: 85,
        lead: {
          name: 'Sarah Johnson',
          email: 'sarah.johnson@example.com',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face'
        },
        members: [
          { id: 1, name: 'John Doe', role: 'Senior Developer', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
          { id: 2, name: 'Jane Smith', role: 'UI/UX Designer', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
          { id: 3, name: 'Mike Wilson', role: 'Frontend Developer', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
          { id: 4, name: 'Emily Brown', role: 'Junior Developer', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face' }
        ]
      },
      {
        id: 2,
        name: 'Product Strategy',
        department: 'Product',
        description: 'Defines product roadmap and strategic initiatives.',
        memberCount: 6,
        activeOKRs: 3,
        completionRate: 92,
        lead: {
          name: 'David Chen',
          email: 'david.chen@example.com',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
        },
        members: [
          { id: 5, name: 'Emily Davis', role: 'Product Manager', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face' },
          { id: 6, name: 'Alex Rodriguez', role: 'Business Analyst', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face' }
        ]
      },
      {
        id: 3,
        name: 'Customer Success',
        department: 'Operations',
        description: 'Ensures customer satisfaction and retention.',
        memberCount: 10,
        activeOKRs: 4,
        completionRate: 78,
        lead: {
          name: 'Lisa Wang',
          email: 'lisa.wang@example.com',
          avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&h=150&fit=crop&crop=face'
        },
        members: [
          { id: 7, name: 'Tom Brown', role: 'Customer Success Manager', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face' },
          { id: 8, name: 'Anna Lee', role: 'Support Specialist', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face' },
          { id: 9, name: 'Chris Taylor', role: 'Account Manager', avatar: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=150&h=150&fit=crop&crop=face' }
        ]
      }
    ];

    const mockOkrs = [
      { id: '1', teamId: 1, title: 'Launch Redesigned Homepage', progress: 85 },
      { id: '2', teamId: 1, title: 'Improve Page Load Speed by 30%', progress: 60 },
      { id: '3', teamId: 2, title: 'Define Q3 Product Roadmap', progress: 100 },
      { id: '4', teamId: 3, title: 'Achieve 95% Customer Satisfaction', progress: 90 },
    ];

    setDepartments(mockDepartments);
    setTeams(mockTeams);
    setOkrs(mockOkrs);
    localStorage.setItem('myokr_departments', JSON.stringify(mockDepartments));
    localStorage.setItem('myokr_teams', JSON.stringify(mockTeams));
    localStorage.setItem('myokr_okrs', JSON.stringify(mockOkrs));
  };
  
  const value = {
    okrs,
    teams,
    departments,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};