import React from 'react';

interface BrutalButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: 'yellow' | 'pink' | 'cyan' | 'white' | 'black';
  children: React.ReactNode;
}

export const BrutalButton: React.FC<BrutalButtonProps> = ({ 
  color = 'white', 
  children, 
  className = '',
  ...props 
}) => {
  const colorClasses = {
    yellow: 'bg-brutal-yellow text-black',
    pink: 'bg-brutal-pink text-white',
    cyan: 'bg-brutal-cyan text-black',
    white: 'bg-white text-black',
    black: 'bg-black text-white',
  };

  return (
    <button 
      className={`
        px-6 py-3 font-bold uppercase tracking-wider
        brutal-border brutal-shadow brutal-shadow-active
        ${colorClasses[color]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};
