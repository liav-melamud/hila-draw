import type { Category, Drawing } from '../types'
import { cat } from './cat'
import { fish } from './fish'
import { owl } from './owl'
import { elephant, hoopoe, ibex, panda, snowMonkey, tiger } from './asia'
import { camel, giraffe, lemur, lion, zebra } from './africa'
import { cow, dolphin, hedgehog, lynx, puffin, rooster, stBernard, stork, wolf } from './europe'
import { armadillo, bison, flamingo, llama, polarBear, raccoon, tortoise, toucan, treeFrog } from './americas'
import { gorilla, hippo, meerkat, orangutan, platypus, redPanda, seal, seaTurtle, tarsier } from './more'
import { bridge } from './nature'
import { axolotl, beaver, brownBear, kangaroo, kiwi, koala, macaw, penguin, reindeer, sloth } from './world'

export const drawings: Drawing[] = [cat, owl, fish, hoopoe, ibex, panda, tiger, elephant, snowMonkey, giraffe, lion, zebra, camel, lemur, brownBear, reindeer, beaver, axolotl, macaw, sloth, kangaroo, koala, kiwi, penguin, orangutan, redPanda, tarsier, gorilla, hippo, meerkat, hedgehog, rooster, lynx, stork, wolf, cow, stBernard, puffin, dolphin, bison, raccoon, polarBear, flamingo, treeFrog, toucan, armadillo, llama, tortoise, platypus, seaTurtle, seal, bridge]


export const categoryNames: Record<Category, string> = {
  animals: 'חיות',
  nature: 'טבע',
  people: 'אנשים',
  things: 'דברים',
  mine: 'הציורים שלי',
}
