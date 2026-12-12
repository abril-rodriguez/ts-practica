export function age(planet: string, seconds: number): number {
  if (planet === 'earth') {
    return Number((seconds / 31557600).toFixed(2))
  } else if (planet === 'mercury') {
    return Number((seconds / (0.2408467 * 31557600)).toFixed(2))
  } else if (planet === 'venus') {
    return Number((seconds / (0.61519726 * 31557600)).toFixed(2))
  } else if (planet === 'mars') {
    return Number((seconds / (1.8808158 * 31557600)).toFixed(2))
  } else if (planet === 'jupiter') {
    return Number((seconds / (11.862615 * 31557600)).toFixed(2))
  } else if (planet === 'saturn') {
    return Number((seconds / (29.447498 * 31557600)).toFixed(2))
  } else if (planet === 'uranus') {
    return Number((seconds / (84.016846 * 31557600)).toFixed(2))
  } else {
    return Number((seconds / (164.79132 * 31557600)).toFixed(2))
  }
}
