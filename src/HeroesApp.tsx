
import { RouterProvider } from 'react-router';
import { appRouter } from './router/app.router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// Crea una instancia de QueryClient para administrar la caché y las consultas.
const queryClient = new QueryClient();

/**
 * Componente raíz de la aplicación.
 * Centraliza la configuración del enrutamiento.
 */
export const HeroesApp = () => {
  return (
    <>
     {/* Proporciona acceso a React Query a todos los componentes hijos. */}
     <QueryClientProvider client={queryClient}>
      
      {/* Provee el router para gestionar la navegación de la aplicación. */}
      <RouterProvider router={appRouter} />

      {/* Permite visualizar y depurar las consultas durante el desarrollo. */}
      <ReactQueryDevtools initialIsOpen={false} />
      
     </QueryClientProvider>
    </>
  );
};
