import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export function Button({ children, variant = 'primary', onClick, type = 'button', className = '' }: ButtonProps) {
  const baseStyles = 'px-8 py-4 rounded-sm transition-all duration-300 font-medium';
  
  const variantStyles = {
    primary: 'bg-[#3C78D5] text-white hover:bg-[#2B5FB0] shadow-sm',
    outline: 'border-2 border-[#3C78D5] text-[#3C78D5] hover:bg-[#3C78D5] hover:text-white'
  };
  
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
