// Importa la interfaz Hero únicamente para utilizarla como tipo de dato.
import type { Hero } from './hero.interface';

/**
 * Define la estructura de la respuesta que devuelve la API
 * al consultar el listado de héroes.
 */
export interface HeroesResponse {
  total: number; // Cantidad total de héroes disponibles.
  pages: number; // Número total de páginas disponibles.
  heroes: Hero[]; // Lista de héroes correspondientes a la página consultada.
}