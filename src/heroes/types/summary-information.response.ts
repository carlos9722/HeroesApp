
import type { Hero } from './hero.interface';

/**
 * Define la estructura de la respuesta del endpoint de resumen estadístico.
 */
export interface SummaryInformationResponse {
  totalHeroes: number;
  strongestHero: Hero;
  smartestHero: Hero;
  heroCount: number;
  villainCount: number;
}
