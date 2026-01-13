import type { ToastPosition } from '../types'

export type Offset = { top?: number | undefined; right?: number | undefined; bottom?: number | undefined; left?: number | undefined }

export interface PositionStyles {
  position: 'fixed'
  top?: string
  right?: string
  bottom?: string
  left?: string
  transform?: string
}

/**
 * Get CSS styles for a toast container based on position and offset
 */
export function getPositionStyles(_position: ToastPosition, offset: Offset): PositionStyles {
  const position = _position
  const styles: PositionStyles = {
    position: 'fixed',
  }

  const offsetValues = {
    top: offset.top ?? 16,
    right: offset.right ?? 16,
    bottom: offset.bottom ?? 16,
    left: offset.left ?? 16,
  }

  switch (position) {
    case 'top-left':
      styles.top = `${offsetValues.top}px`
      styles.left = `${offsetValues.left}px`
      break

    case 'top-center':
      styles.top = `${offsetValues.top}px`
      styles.left = '50%'
      styles.transform = 'translateX(-50%)'
      break

    case 'top-right':
      styles.top = `${offsetValues.top}px`
      styles.right = `${offsetValues.right}px`
      break

    case 'bottom-left':
      styles.bottom = `${offsetValues.bottom}px`
      styles.left = `${offsetValues.left}px`
      break

    case 'bottom-center':
      styles.bottom = `${offsetValues.bottom}px`
      styles.left = '50%'
      styles.transform = 'translateX(-50%)'
      break

    case 'bottom-right':
      styles.bottom = `${offsetValues.bottom}px`
      styles.right = `${offsetValues.right}px`
      break
  }

  return styles
}

/**
 * Get the animation direction based on position
 */
export function getAnimationDirection(_position: ToastPosition): 'up' | 'down' | 'left' | 'right' {
  const position = _position
  const directionMap: Record<ToastPosition, 'up' | 'down' | 'left' | 'right'> = {
    'top-left': 'down',
    'top-center': 'down',
    'top-right': 'down',
    'bottom-left': 'up',
    'bottom-center': 'up',
    'bottom-right': 'up',
  }

  return directionMap[position]
}

/**
 * Get the axis (horizontal or vertical) for stacking
 */
export function getStackingAxis(_position: ToastPosition): 'horizontal' | 'vertical' {
  const position = _position
  const axisMap: Record<ToastPosition, 'horizontal' | 'vertical'> = {
    'top-left': 'vertical',
    'top-center': 'vertical',
    'top-right': 'vertical',
    'bottom-left': 'vertical',
    'bottom-center': 'vertical',
    'bottom-right': 'vertical',
  }

  return axisMap[position]
}

/**
 * Get the CSS class for the container based on position
 */
export function getContainerClass(_position: ToastPosition): string {
  const position = _position
  return `toast-container toast-container-${position}`
}

/**
 * Validate position value
 */
export function isValidPosition(position: string): position is ToastPosition {
  const validPositions: ToastPosition[] = [
    'top-left',
    'top-center',
    'top-right',
    'bottom-left',
    'bottom-center',
    'bottom-right',
  ]

  return validPositions.includes(position as ToastPosition)
}

/**
 * Get default offset if not provided
 */
export function getDefaultOffset(): Offset {
  return {
    top: 16,
    right: 16,
    bottom: 16,
    left: 16,
  }
}

/**
 * Merge user offset with defaults
 */
export function mergeOffset(userOffset?: Offset): Offset {
  const defaultOffset = getDefaultOffset()

  if (!userOffset) {
    return defaultOffset
  }

  return {
    top: userOffset.top ?? defaultOffset.top,
    right: userOffset.right ?? defaultOffset.right,
    bottom: userOffset.bottom ?? defaultOffset.bottom,
    left: userOffset.left ?? defaultOffset.left,
  }
}

/**
 * Calculate gap spacing for stacked toasts
 */
export function calculateGap(gap: number, index: number): string {
  return `${gap * index}px`
}

/**
 * Get CSS flex direction for container based on position
 */
export function getFlexDirection(_position: ToastPosition): 'column' | 'column-reverse' {
  const position = _position
  // All positions stack vertically by default
  // For horizontal stacking (not implemented yet), this would return 'row' or 'row-reverse'
  return 'column'
}

/**
 * Check if position is in the top half of the screen
 */
export function isTopPosition(_position: ToastPosition): boolean {
  const position = _position
  return position.startsWith('top')
}

/**
 * Check if position is in the bottom half of the screen
 */
export function isBottomPosition(_position: ToastPosition): boolean {
  const position = _position
  return position.startsWith('bottom')
}

/**
 * Check if position is centered horizontally
 */
export function isCenterPosition(_position: ToastPosition): boolean {
  const position = _position
  return position.endsWith('center')
}

/**
 * Check if position is on the left
 */
export function isLeftPosition(_position: ToastPosition): boolean {
  const position = _position
  return position.endsWith('left')
}

/**
 * Check if position is on the right
 */
export function isRightPosition(_position: ToastPosition): boolean {
  const position = _position
  return position.endsWith('right')
}

/**
 * Get the opposite position (mirror horizontally)
 */
export function getOppositePosition(_position: ToastPosition): ToastPosition {
  const position = _position
  const oppositeMap: Record<ToastPosition, ToastPosition> = {
    'top-left': 'top-right',
    'top-center': 'top-center',
    'top-right': 'top-left',
    'bottom-left': 'bottom-right',
    'bottom-center': 'bottom-center',
    'bottom-right': 'bottom-left',
  }

  return oppositeMap[position]
}

/**
 * Calculate z-index for toasts to ensure proper stacking
 */
export function calculateZIndex(_position: ToastPosition, index: number): number {
  const baseZIndex = 9999
  return baseZIndex + index
}

/**
 * Get responsive breakpoint for mobile adjustments
 */
export function isMobilePosition(_position: ToastPosition, screenWidth: number): boolean {
  // On mobile, prefer bottom-center or top-center for better UX
  if (screenWidth < 640) {
    return _position === 'top-left' || _position === 'top-right' || _position === 'bottom-left' || _position === 'bottom-right'
  }
  return false
}

/**
 * Adjust position for mobile screens
 */
export function adjustForMobile(_position: ToastPosition): ToastPosition {
  const position = _position
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640

  if (!isMobile) {
    return position
  }

  // Convert corner positions to center positions on mobile
  const mobileAdjustment: Record<ToastPosition, ToastPosition> = {
    'top-left': 'top-center',
    'top-center': 'top-center',
    'top-right': 'top-center',
    'bottom-left': 'bottom-center',
    'bottom-center': 'bottom-center',
    'bottom-right': 'bottom-center',
  }

  return mobileAdjustment[position]
}

/**
 * Get maximum width for toast based on position
 */
export function getMaxWidth(_position: ToastPosition, screenWidth: number): string | undefined {
  // On corner positions with narrow screens, limit width
  if (screenWidth < 640 && (isLeftPosition(_position) || isRightPosition(_position))) {
    return `${Math.min(screenWidth * 0.9, 400)}px`
  }

  return undefined
}
