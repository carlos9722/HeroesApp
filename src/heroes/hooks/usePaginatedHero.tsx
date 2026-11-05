// Importa useQuery para gestionar peticiones, caché y estados de carga.
import { useQuery } from '@tanstack/react-query';

// Importa la acción encargada de consultar los héroes desde la API.
import { getHeroesByPageAction } from '../actions/get-heroes-by-page.action';

/**
 * Hook personalizado para consultar héroes mediante paginación y categoría.
 *
 * Utiliza TanStack Query para administrar la petición y almacenar
 * los resultados en caché según los parámetros de búsqueda.
 *
 * @param page - Número de página que se desea consultar.
 * @param limit - Cantidad de héroes por página.
 * @param category - Categoría de héroes. Por defecto: 'all'.
 *
 * @returns Estado y datos de la consulta administrados por React Query.
 */
export const usePaginatedHero = (
  page: number,
  limit: number,
  category = 'all'
) => {
  return useQuery({
    // Identifica de forma única cada consulta según sus parámetros.
    // Si cambia la página, el límite o la categoría, se genera otra consulta.
    queryKey: ['heroes', { page, limit, category }],

    // Ejecuta la petición a la API utilizando los parámetros recibidos.
    queryFn: () => getHeroesByPageAction(+page, +limit, category),

    // Mantiene los datos en estado fresco durante 5 minutos.
    // Durante este tiempo, React Query evita una nueva petición automática
    // por considerarlos datos recientes.
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
};