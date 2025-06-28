import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TeamMemberTooltip = ({ member, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      tabIndex={0}
    >
      {children}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full w-max max-w-xs bg-slate-800 text-white text-sm rounded-md px-3 py-2 shadow-lg z-10 pointer-events-none border border-white/20"
            role="tooltip"
          >
            <p className="font-semibold">{member.name}</p>
            <p className="text-white/70">{member.role}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TeamMemberTooltip;