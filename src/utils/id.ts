import { TOAST_ID_PREFIX } from '../types'

let counter = 0

/**
 * Generate a unique ID for toast instances
 * @param prefix Optional prefix for the ID
 * @returns Unique toast ID
 */
export function generateId(prefix = TOAST_ID_PREFIX) {
  const id = `${prefix}_${Date.now()}_${counter}`
  counter++
  return id
}

/**
 * Reset the ID counter (useful for testing)
 */
export function resetIdCounter() {
  counter = 0
}
