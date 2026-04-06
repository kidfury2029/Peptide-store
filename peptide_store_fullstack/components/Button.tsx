import React from 'react';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'outline' | 'default'; size?: 'sm' | 'md'; }
export const Button: React.FC<ButtonProps> = ({ children, variant='default', size='md', ...props }) => {
  const base = 'rounded-lg font-semibold transition-all';
  const sizes = { sm: 'px-3 py-1 text-sm', md: 'px-4 py-2 text-base' };
  const variants = { default: 'bg-blue-500 text-white hover:bg-blue-600', outline: 'border border-blue-500 text-blue-500 hover:bg-blue-100' };
  return <button className={`${base} ${sizes[size]} ${variants[variant]}`} {...props}>{children}</button>;
};
