import type { ToasterComponentProps } from '../../../types'
import { useToasts } from '../hooks/useToasts'
import { Toast } from './Toast'

/**
 * Toaster component props
 */
export interface ToasterProps extends Omit<ToasterComponentProps, 'children'> {
  /**
   * Custom component for rendering toasts
   */
  component?: React.ComponentType<{ toast: any }>
}

/**
 * Default toaster component
 */
export function Toaster({
  component: Component = Toast,
  ...config
}: ToasterProps) {
  const { toasts } = useToasts()

  // Group toasts by position
  const toastsByPosition = toasts.reduce((acc, toast) => {
    const position = toast.position
    if (!acc[position]) {
      acc[position] = []
    }
    acc[position]!.push(toast)
    return acc
  }, {} as Record<string, typeof toasts>)

  return (
    <>
      {Object.entries(toastsByPosition).map(([position, positionToasts]) => (
        <div
          key={position}
          className={`toast-container toast-container-${position}`}
          style={{
            position: 'fixed',
            pointerEvents: 'none',
            zIndex: 9999,
            ...getPositionStyles(position as any, config),
          }}
        >
          {positionToasts.map((toast) => (
            <div
              key={toast.id}
              style={{
                pointerEvents: 'auto',
              }}
            >
              <Component toast={toast} />
            </div>
          ))}
        </div>
      ))}
    </>
  )
}

/**
 * Get position styles for container
 */
function getPositionStyles(
  position: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right',
  config: any
) {
  const offset = config.offset || {
    top: 16,
    right: 16,
    bottom: 16,
    left: 16,
  }

  const styles: React.CSSProperties = {
    top: position.startsWith('top') ? `${offset.top}px` : undefined,
    bottom: position.startsWith('bottom') ? `${offset.bottom}px` : undefined,
    left: position.endsWith('left') ? `${offset.left}px` : undefined,
    right: position.endsWith('right') ? `${offset.right}px` : undefined,
    transform: position.endsWith('center') ? 'translateX(-50%)' : undefined,
  }

  return styles
}
