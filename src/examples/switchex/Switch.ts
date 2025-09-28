const powerToHeroMap: Record<string, string> = {
  wind: 'Storm',
  laser: 'Cyclops',
  DEFAULT: 'Aquaman',
}

export function getHero(power: string): string {
  return powerToHeroMap[power] ?? powerToHeroMap['DEFAULT']
}

export type PowerUsageContext = {
  power: string
}

export interface Hero {
  usePower(powerConsumer: (PowerUsageContext: PowerUsageContext) => void): void
}

export class Storm implements Hero {
  usePower(powerConsumer: (PowerUsageContext: PowerUsageContext) => void): void {
    powerConsumer({power: 'pust, pust'})
  }
}

export class Cyclops implements Hero {
  usePower(powerConsumer: (PowerUsageContext: PowerUsageContext) => void): void {
    powerConsumer({power: 'pew, pew'})
  }
}

export class DefaultHero implements Hero {
  usePower(powerConsumer: (PowerUsageContext: PowerUsageContext) => void): void {
    powerConsumer({power: 'wait and bleed'})
  }
}

const heroMap: Record<string, () => Hero> = {
  Storm: () => new Storm(),
  Cyclops: () => new Cyclops(),
  DEFAULT: () => new DefaultHero(),
}

export function createHero(heroName: string): Hero {
  const factory = heroMap[heroName] ?? heroMap['DEFAULT']
  return factory()
}
