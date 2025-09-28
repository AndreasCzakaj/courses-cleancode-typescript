import {describe, it, expect, beforeEach} from 'vitest'
import {
  createHero,
  getHero,
  getPower,
  PowerUsageContext,
  usePower,
} from '@src/examples/switchex/Switch'

describe('SwitchTest 1', () => {
  it.each([
    ['', 'Aquaman'],
    ['unknown', 'Aquaman'],
    ['wind', 'Storm'],
    ['laser', 'Cyclops'],
  ])('should yield %s for input %s', (power: string, expected: string) => {
    expect(getHero(power)).toEqual(expected)
  })
})

describe('SwitchTest 2', () => {
  it.each([
    ['', 'wait and bleed'],
    ['unknown', 'wait and bleed'],
    ['Storm', 'pust, pust'],
    ['Cyclops', 'pew, pew'],
  ])('should yield %s for input %s', (heroName: string, expected: string) => {
    const collector: PowerUsageContext[] = []
    const powerConsumer = (context: PowerUsageContext) => collector.push(context)
    const hero = createHero(heroName)
    hero.usePower(powerConsumer)
    expect(collector).toEqual([{power: expected}])
  })
})
