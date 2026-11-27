import lab1 from './lab1'
import lab2 from './lab2'
import lab3 from './lab3'
import lab4 from './lab4'
import lab5 from './lab5'
import lab6 from './lab6'

export const labs = [lab1, lab2, lab3, lab4, lab5, lab6]

export const findLab = (slug: string) => labs.find((l) => l.slug === slug)
