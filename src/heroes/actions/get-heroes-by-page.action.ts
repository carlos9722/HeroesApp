
import { heroApi } from '../api/hero.api';
import type { HeroesResponse } from '../types/get-heroes.response';

// URL base del servidor para construir las rutas completas de las imágenes.
const BASE_URL = import.meta.env.VITE_API_URL;

/**
 * Obtiene una lista paginada de héroes, filtrada opcionalmente por categoría.
 *
 * @param page - Página que se desea consultar.
 * @param limit - Cantidad de héroes por página (por defecto: 6).
 * @param category - Categoría de héroes (por defecto: 'all').
 * @returns La respuesta de la API con las URLs completas de las imágenes.
 */
export const getHeroesByPageAction = async (
  page: number,
  limit: number = 6,
  category: string = 'all'
): Promise<HeroesResponse> => {
  // Garantiza que la página y el límite sean números enteros positivos.
  if (!Number.isInteger(page) || page < 1) {
    page = 1;
  }

  if (!Number.isInteger(limit) || limit < 1) {
    limit = 6;
  }

  // Calcula el desplazamiento y envía los filtros de paginación a la API.
  const { data } = await heroApi.get<HeroesResponse>('/', {
    params: {
      limit,
      offset: (page - 1) * limit,
      category,
    },
  });

  // Construye la URL completa de cada imagen conservando las demás propiedades.
  const heroes = data.heroes.map((hero) => ({
    ...hero,
    image: `${BASE_URL}/images/${hero.image}`,
  }));

  // Conserva los datos de paginación y reemplaza la lista por los héroes transformados.
  return {
    ...data,
    heroes,
  };
};
