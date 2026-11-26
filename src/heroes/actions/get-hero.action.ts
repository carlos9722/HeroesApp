
import { heroApi } from '../api/hero.api';
import type { Hero } from '../types/hero.interface';

// URL base del servidor para construir las rutas de las imágenes.
const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroAction = async (idSlug: string) => {
  const { data } = await heroApi.get<Hero>(`/${idSlug}`);

  return {
    ...data,
    // Construye la URL completa de la imagen utilizando su nombre recibido desde la API.
    image: `${BASE_URL}/images/${data.image}`,
  };
};
