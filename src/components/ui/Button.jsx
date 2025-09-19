import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  disabled = false,
  ...props 
}) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-all duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'btn-primary focus:ring-pengu-green',
    secondary: 'bg-surface text-neutral-100 hover:bg-neutral-500/20 border border-neutral-500/30',
    outline: 'border border-pengu-green/30 text-pengu-green hover:bg-pengu-green/10',
    destructive: 'bg-danger text-white hover:bg-danger/90 focus:ring-danger'
  }

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button