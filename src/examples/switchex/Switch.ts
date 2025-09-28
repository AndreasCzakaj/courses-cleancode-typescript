const powerToHeroMap: Record<string, string> = {
  wind: 'Storm',
  laser: 'Cyclops',
  DEFAULT: 'Aquaman',
}

export function getHero(power: string): string {
  return powerToHeroMap[power] ?? powerToHeroMap['DEFAULT']
}

const heroToPowerMap: Record<string, string> = {
  Storm: 'pust, pust',
  Cyclops: 'pew, pew',
  DEFAULT: 'wait and bleed',
}

export function getPower(heroName: string): string {
  return heroToPowerMap[heroName] ?? heroToPowerMap['DEFAULT']
}

export function usePower(
  heroName: string,
  powerConsumer: (PowerUsageContext: PowerUsageContext) => void,
): void {
  const power = getPower(heroName)
  powerConsumer({power})
}

export type PowerUsageContext = {
  power: string
}
