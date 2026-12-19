import type { Category, Drawing } from '../types'
import { cat } from './cat'
import { fish } from './fish'
import { owl } from './owl'
import { elephant, hoopoe, ibex, panda, snowMonkey, tiger } from './asia'
import { camel, giraffe, lemur, lion, zebra } from './africa'
import { bridge } from './nature'
import { axolotl, beaver, brownBear, kangaroo, kiwi, koala, macaw, penguin, reindeer, sloth } from './world'

export const drawings: Drawing[] = [cat, owl, fish, hoopoe, ibex, panda, tiger, elephant, snowMonkey, giraffe, lion, zebra, camel, lemur, brownBear, reindeer, beaver, axolotl, macaw, sloth, kangaroo, koala, kiwi, penguin, bridge]

export const categoryNames: Record<Category, string> = {
  animals: 'חיות',
  nature: 'טבע',
  people: 'אנשים',
  things: 'דברים',
  mine: 'הציורים שלי',
}
