
import { heroApi } from '../api/hero.api';
import type { SummaryInformationResponse } from '../types/summary-information.response';

/**
 * Obtiene el resumen estadístico de los héroes desde la API.
 *
 * @returns Una promesa con la información estadística de los personajes.
 */
export const getSummaryAction = async () => {
  // Realiza una petición GET al endpoint de estadísticas y tipa la respuesta recibida.
  const { data } = await heroApi.get<SummaryInformationResponse>('/summary');

  return data;
};
