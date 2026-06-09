import React from 'react';
import { Check, User, Code, Briefcase, FolderGit2, Share2, Award } from 'lucide-react';

export const StepProgressBar = ({ currentStep, totalSteps = 6, completedSteps = [] }) => {
  const steps = [
    { label: 'Profile', icon: User },
    { label: 'Skills', icon: Code },
    { label: 'Experience', icon: Briefcase },
    { label: 'Projects', icon: FolderGit2 },
    { label: 'Socials', icon: Share2 },
    { label: 'Credentials', icon: Award }
  ];

  return (
    <div className="w-full py-4">
      {/* Visual Stepper */}
      <div className="flex items-center justify-between relative">
        {/* Connection Bar Background */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-light-border dark:bg-dark-border z-0" />
        
        {/* Connection Bar Progress Fill */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-primary to-primary-light z-0 transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />

        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isCompleted = completedSteps[idx] === true;
          const isActive = stepNum === currentStep;
          const StepIcon = step.icon;

          return (
            <div key={idx} className="flex flex-col items-center relative z-10">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${isCompleted 
                    ? 'bg-primary border-primary text-white shadow-purple-glow' 
                    : isActive 
                      ? 'bg-light-bg dark:bg-dark-bg border-primary text-primary dark:text-primary-light shadow-purple-glow' 
                      : 'bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border text-light-text/40 dark:text-dark-text/40'
                  }
                `}
              >
                {isCompleted ? <Check size={18} /> : <StepIcon size={18} />}
              </div>
              <span
                className={`
                  text-xs font-semibold mt-2 hidden sm:block transition-all
                  ${isActive 
                    ? 'text-primary dark:text-primary-light' 
                    : isCompleted 
                      ? 'text-light-text dark:text-dark-text' 
                      : 'text-light-text/50 dark:text-dark-text/50'
                  }
                `}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepProgressBar;
