
import { useQuery } from '@tanstack/react-query';
import { getSummaryAction } from '../actions/get-summary.action';

/**
 * Hook personalizado para obtener y gestionar el resumen estadístico de los héroes.
 *
 * Utiliza TanStack Query para administrar la consulta y mantener los datos en caché.
 */
export const useHeroSummary = () => {
  return useQuery({
    // Identificador único de la consulta dentro de la caché de TanStack Query.
    queryKey: ['summary-information'],

    // Función encargada de obtener los datos desde la API.
    queryFn: getSummaryAction,

    // Mantiene los datos como frescos durante 5 minutos.
    staleTime: 1000 * 60 * 5,
  });
};
