import React from 'react';

export const GlassCard = ({ 
  children, 
  className = '', 
  hoverEffect = false,
  glowEffect = false,
  ...props 
}) => {
  return (
    <div
      className={`
        backdrop-blur-md rounded-2xl transition-all duration-300
        bg-light-card dark:bg-dark-card
        border border-light-border dark:border-dark-border
        text-light-text dark:text-dark-text
        ${hoverEffect ? 'hover:scale-[1.01] hover:border-primary-light/40 dark:hover:border-primary/50 hover:shadow-lg dark:hover:shadow-purple-glow/10' : ''}
        ${glowEffect ? 'shadow-purple-glow dark:shadow-purple-glow-lg/10 border-primary-light/30 dark:border-primary/40' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
