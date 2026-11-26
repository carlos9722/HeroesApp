
import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';

import { AdminLayout } from '@/admin/layouts/AdminLayout';
import { AdminPage } from '@/admin/pages/AdminPage';
import { HeroesLayout } from '@/heroes/layouts/HeroesLayout';
import { HomePage } from '@/heroes/pages/home/HomePage';

// Importa estas páginas bajo demanda para reducir el tamaño de la carga inicial.
const HeroPage = lazy(() => import('@/heroes/pages/hero/HeroPage'));
const SearchPage = lazy(() => import('@/heroes/pages/search/SearchPage'));

/**
 * Configura las rutas de la aplicación.
 *
 * Organiza las páginas según su módulo y utiliza layouts
 * para compartir estructuras visuales entre rutas relacionadas.
 */
export const appRouter = createBrowserRouter([
  {
    // Módulo público: páginas relacionadas con los héroes.
    path: '/',
    element: <HeroesLayout />,
    children: [
      {
        // Ruta principal del módulo de héroes.
        index: true,
        element: <HomePage />,
      },
      {
        // Muestra el detalle de un héroe según su identificador en la URL.
        path: 'heroes/:idSlug',
        element: (
          <Suspense fallback={<div>Cargando héroe...</div>}>
            <HeroPage />
          </Suspense>
        ),
      },
      {
        // Permite buscar héroes.
        path: 'search',
        element: (
          <Suspense fallback={<div>Cargando búsqueda...</div>}>
            <SearchPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    // Módulo privado o administrativo, según las reglas de acceso de la aplicación.
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        // Página principal del módulo administrativo.
        index: true,
        element: <AdminPage />,
      },
    ],
  },
]);
