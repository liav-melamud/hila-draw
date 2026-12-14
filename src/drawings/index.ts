import type { Category, Drawing } from '../types'
import { cat } from './cat'
import { fish } from './fish'
import { owl } from './owl'

export const drawings: Drawing[] = [cat, owl, fish]

export const categoryNames: Record<Category, string> = {
  animals: 'חיות',
  nature: 'טבע',
  people: 'אנשים',
  things: 'דברים',
  mine: 'הציורים שלי',
}
