import React from 'react'

const Input = ({ 
  icon,
  className = '',
  ...props 
}) => {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-500">
          {icon}
        </div>
      )}
      <input
        className={`
          w-full px-3 py-2 bg-bg border border-neutral-500/30 rounded-lg 
          text-neutral-100 placeholder-neutral-500 
          focus:outline-none focus:border-pengu-green focus:ring-1 focus:ring-pengu-green/20
          ${icon ? 'pl-10' : ''} ${className}
        `}
        {...props}
      />
    </div>
  )
}

export default Input