import React from 'react'
import { AlertTriangle, Info, CheckCircle, X } from 'lucide-react'

const AlertBanner = ({ 
  type = 'info', 
  title, 
  message, 
  onClose,
  className = '' 
}) => {
  const types = {
    info: {
      bg: 'bg-primary/10',
      border: 'border-primary/20',
      text: 'text-primary',
      icon: Info
    },
    success: {
      bg: 'bg-success/10',
      border: 'border-success/20', 
      text: 'text-success',
      icon: CheckCircle
    },
    warning: {
      bg: 'bg-warning/10',
      border: 'border-warning/20',
      text: 'text-warning', 
      icon: AlertTriangle
    },
    danger: {
      bg: 'bg-danger/10',
      border: 'border-danger/20',
      text: 'text-danger',
      icon: AlertTriangle
    }
  }

  const config = types[type]
  const Icon = config.icon

  return (
    <div className={`
      ${config.bg} ${config.border} border rounded-lg p-4 ${className}
    `}>
      <div className="flex items-start space-x-3">
        <Icon className={`h-5 w-5 ${config.text} flex-shrink-0 mt-0.5`} />
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className={`font-medium ${config.text} mb-1`}>{title}</h4>
          )}
          <p className="text-sm text-neutral-100">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className={`${config.text} hover:opacity-70 flex-shrink-0`}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default AlertBanner