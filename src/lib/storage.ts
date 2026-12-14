import type { Drawing } from '../types'

const MINE_KEY = 'hila-draw:my-drawings'
const API_KEY = 'hila-draw:anthropic-key'

export function loadMyDrawings(): Drawing[] {
  try {
    return JSON.parse(localStorage.getItem(MINE_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function saveMyDrawings(list: Drawing[]) {
  localStorage.setItem(MINE_KEY, JSON.stringify(list))
}

export const apiKeyStore = {
  get: () => localStorage.getItem(API_KEY) ?? '',
  set: (key: string) => localStorage.setItem(API_KEY, key.trim()),
  clear: () => localStorage.removeItem(API_KEY),
}
