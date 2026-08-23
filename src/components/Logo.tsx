import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', size = 'md', className = '' }) => {
  const sizes = { sm: 'text-lg', md: 'text-xl', lg: 'text-2xl' };
  const iconSizes = { sm: 'w-6 h-6', md: 'w-8 h-8', lg: 'w-10 h-10' };
  const textColor = variant === 'light' ? 'text-white' : 'text-navy';
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`${iconSizes[size]} relative`}>
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="10" fill="#4f46e5"/>
          <path d="M20 8L8 18H12V30H18V24H22V30H28V18H32L20 8Z" fill="white"/>
          <circle cx="20" cy="18" r="3" fill="#4f46e5"/>
        </svg>
      </div>
      <span className={`font-bold ${sizes[size]} ${textColor}`}>
        PropScore<span className="text-primary">.com</span>
      </span>
    </div>
  );
};
