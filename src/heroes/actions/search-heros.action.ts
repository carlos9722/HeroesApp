
import { heroApi } from '../api/hero.api';
import type { Hero } from '../types/hero.interface';

// Obtiene la URL base de la API desde las variables de entorno.
const VITE_API_URL = import.meta.env.VITE_API_URL;

// Filtros opcionales disponibles para buscar héroes.
interface Options {
  name?: string;
  team?: string;
  category?: string;
  universe?: string;
  status?: string;
  strength?: string;
}

/**
 * Busca héroes según los filtros proporcionados.
 *
 * Si no se especifican filtros, devuelve un arreglo vacío
 * sin realizar una petición a la API.
 */
export const searchHeroesAction = async (options: Options = {}) => {
  const { name, team, category, universe, status, strength } = options;

  // Evita realizar la petición cuando no se proporciona ningún filtro.
  if (!name && !team && !category && !universe && !status && !strength) {
    return [];
  }

  // Consulta la API utilizando los filtros de búsqueda recibidos.
  const { data } = await heroApi.get<Hero[]>('/search', {
    params: {
      name,
      team,
      category,
      universe,
      status,
      strength,
    },
  });

  // Construye las URL completas de las imágenes recibidas desde la API.
  return data.map((hero) => ({
    ...hero,
    image: `${VITE_API_URL}/images/${hero.image}`,
  }));
};
