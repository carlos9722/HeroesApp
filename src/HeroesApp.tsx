
import { RouterProvider } from 'react-router';
import { appRouter } from './router/app.router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { FavoriteHeroProvider } from './heroes/context/FavoriteHeroContext';

// Instancia de React Query para administrar la caché y las consultas de la aplicación.
const queryClient = new QueryClient();

/**
 * Componente raíz de la aplicación.
 * Centraliza los proveedores globales y la configuración del enrutamiento.
 */
export const HeroesApp = () => {
  return (
    <>
      {/* Proporciona acceso a React Query a todos los componentes hijos. */}
      <QueryClientProvider client={queryClient}>
        {/* Proporciona acceso al estado y las funciones de héroes favoritos a los componentes hijos. */}
        <FavoriteHeroProvider>
          {/* Proporciona el router encargado de gestionar la navegación. */}
          <RouterProvider router={appRouter} />

          {/* Permite inspeccionar y depurar las consultas de React Query durante el desarrollo. */}
          <ReactQueryDevtools initialIsOpen={false} />
        </FavoriteHeroProvider>
      </QueryClientProvider>
    </>
  );
};
