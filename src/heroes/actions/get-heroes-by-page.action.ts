// Importa la instancia de Axios configurada para realizar peticiones a la API.
import { heroApi } from '../api/hero.api';

// Importa el tipo que define la estructura de la respuesta de la API.
import type { HeroesResponse } from '../types/get-heroes.response';

// URL base del servidor, obtenida desde las variables de entorno.
const BASE_URL = import.meta.env.VITE_API_URL;

/**
 * Obtiene una lista de héroes según la página, cantidad y categoría seleccionadas.
 *
 * @param page - Número de página que se desea consultar.
 * @param limit - Cantidad de héroes por página. Por defecto: 6.
 * @param category - Categoría de héroes. Por defecto: 'all' (todas).
 *
 * @returns Una promesa con la respuesta de héroes y sus imágenes completas.
 */
export const getHeroesByPageAction = async (
  page: number, // 1
  limit: number = 6,
  category: string = 'all'
): Promise<HeroesResponse> => {

  // Si el número de página no es válido, se establece la primera página.
  if (isNaN(page)) {
    page = 1;
  }

  // Si el límite no es válido, se utiliza el valor predeterminado de 6 héroes.
  if (isNaN(limit)) {
    limit = 6;
  }

  // Realiza la petición a la API enviando los parámetros de paginación y categoría.
  const { data } = await heroApi.get<HeroesResponse>(`/`, {
    params: {
      limit: limit,
      offset: (page - 1) * limit, // Calcula cuántos registros debe saltar la API.
      category: category,
    },
  });

  // Completa la URL de cada imagen para poder cargarla desde el servidor.
  const heroes = data.heroes.map((hero) => ({
    ...hero, // Conserva todas las propiedades originales del héroe.
    image: `${BASE_URL}/images/${hero.image}`, // Construye la ruta completa de la imagen.
  }));

  // Retorna la respuesta original conservando sus propiedades
  // y reemplazando la lista de héroes por la versión con imágenes completas.
  return {
    ...data,
    heroes: heroes,
  };
};