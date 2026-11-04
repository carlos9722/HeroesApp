// Importa Axios para realizar peticiones HTTP al servidor.
import axios from 'axios';

// Obtiene la URL base del servidor desde las variables de entorno.
const BASE_URL = import.meta.env.VITE_API_URL;

/**
 * Instancia de Axios configurada para comunicarse con el módulo de héroes.
 *
 * Centraliza la configuración de las peticiones HTTP, evitando repetir
 * la URL base en cada llamada a la API.
 */
export const heroApi = axios.create({
  baseURL: `${BASE_URL}/api/heroes`,
});