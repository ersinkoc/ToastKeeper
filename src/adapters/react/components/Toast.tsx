import { useEffect, useState } from 'react'
import type { Toast as ToastType, ToastAction } from '../../../types'
import { useToasts } from '../hooks/useToasts'

export interface ToastProps {
  toast: ToastType
}

/**
 * Individual toast component
 */
export function Toast({ toast }: ToastProps) {
  const { dismiss } = useToasts()
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Auto-dismiss if duration is set
    if (toast.duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(() => dismiss(toast.id), 300) // Wait for animation
      }, toast.duration)

      return () => clearTimeout(timer)
    }
    return undefined
  }, [toast.id, toast.duration, dismiss])

  if (!isVisible) {
    return null
  }

  /**
   * Handle dismiss
   */
  function handleDismiss(): void {
    setIsVisible(false)
    setTimeout(() => dismiss(toast.id), 300)
  }

  /**
   * Handle action click
   */
  function handleActionClick(action: any): void {
    action.onClick(toast)
  }

  return (
    <div
      className={`toast toast-${toast.type} toast-${toast.animation}`}
      data-toast-id={toast.id}
      data-toast-type={toast.type}
      data-animation={toast.animation}
      role={toast.role}
      aria-live={toast.ariaLive}
      aria-label={`${toast.type} notification`}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '8px',
        padding: '12px 16px',
        margin: '4px 0',
        background: '#ffffff',
        color: '#1f2937',
        borderRadius: '6px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        maxWidth: '400px',
        ...toast.style,
      }}
      onClick={toast.dismissible ? handleDismiss : undefined}
    >
      {/* Icon */}
      {toast.icon !== false && (
        <span
          className="toast-icon"
          aria-hidden="true"
          style={{
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '20px',
            height: '20px',
            fontSize: '16px',
          }}
        >
          {toast.icon}
        </span>
      )}

      {/* Content */}
      <div className="toast-content" style={{ flex: 1, minWidth: 0 }}>
        {/* Title */}
        {toast.title && (
          <strong
            className="toast-title"
            style={{
              display: 'block',
              fontWeight: 600,
              marginBottom: '2px',
            }}
          >
            {toast.title}
          </strong>
        )}

        {/* Message */}
        <p
          className="toast-text"
          style={{
            margin: 0,
          }}
        >
          {typeof toast.message === 'function' ? (toast.message as () => string)() : toast.message}
        </p>
      </div>

      {/* Actions */}
      {toast.action && (
        <div className="toast-actions" style={{ display: 'flex', gap: '4px', marginLeft: '8px' }}>
          {Array.isArray(toast.action) ? (
            (toast.action as ToastAction[]).map((action: ToastAction, index: number) => (
              <button
                key={index}
                type="button"
                className="toast-action"
                onClick={(e) => {
                  e.stopPropagation()
                  handleActionClick(action)
                }}
                style={{
                  appearance: 'none',
                  border: 'none',
                  background: 'transparent',
                  color: 'inherit',
                  fontSize: '12px',
                  fontWeight: 500,
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  ...action.style,
                }}
              >
                {action.label}
              </button>
            ))
          ) : (
            <button
              type="button"
              className="toast-action"
              onClick={(e) => {
                e.stopPropagation()
                handleActionClick(toast.action as ToastAction)
              }}
              style={{
                appearance: 'none',
                border: 'none',
                background: 'transparent',
                color: 'inherit',
                fontSize: '12px',
                fontWeight: 500,
                padding: '4px 8px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              {(toast.action as ToastAction).label}
            </button>
          )}
        </div>
      )}

      {/* Progress */}
      {toast.progress && (
        <div
          className="toast-progress"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            height: '2px',
            background: 'currentColor',
            opacity: 0.3,
            animation: toast.duration > 0 ? `progress ${toast.duration}ms linear forwards` : 'none',
          }}
        />
      )}
    </div>
  )
}
