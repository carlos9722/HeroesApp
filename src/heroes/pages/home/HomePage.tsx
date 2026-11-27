
// Componentes de pestañas para organizar el contenido por categorías.
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

// Componentes reutilizables para la presentación de la página.
import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { CustomPagination } from '@/components/custom/CustomPagination';
import { CustomBreadcrumbs } from '@/components/custom/CustomBreadcrumbs';

// Componentes específicos para mostrar información de los héroes.
import { HeroStats } from '@/heroes/components/HeroStats';
import { HeroGrid } from '@/heroes/components/HeroGrid';

// Hooks de React para gestionar estados y memorizar valores calculados.
import { useMemo, useState } from 'react';

// Hooks personalizados para obtener héroes y su resumen estadístico.
import { usePaginatedHero } from '@/heroes/hooks/usePaginatedHero';
import { useHeroSummary } from '@/heroes/hooks/useHeroSummary';

// Hook de React Router para consultar y modificar los parámetros de la URL.
import { useSearchParams } from 'react-router';

/**
 * Página principal de la aplicación.
 *
 * Permite visualizar los personajes, consultar sus categorías
 * y navegar entre los resultados mediante paginación.
 */
export const HomePage = () => {

  // Obtiene y permite modificar los parámetros de consulta de la URL.
  const [searchParams, setSearchParams] = useSearchParams();

  // Recupera los filtros y valores de paginación desde la URL.
  // Si no existen, utiliza los valores predeterminados.
  const activeTab = searchParams.get('tab') ?? 'all';
  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '6';
  const category = searchParams.get('category') ?? 'all';


  // Valida que la pestaña seleccionada pertenezca a las categorías permitidas.
  // useMemo evita recalcular el valor mientras activeTab no cambie.
  const selectedTab = useMemo(() => {
    const validTabs = ['all', 'favorites', 'heroes', 'villains'];
    return validTabs.includes(activeTab) ? activeTab : 'all';
  }, [activeTab]);

  // Obtiene los héroes según los parámetros de paginación y categoría.
  // El operador + convierte los valores de página y límite de string a number.
  const { data: heroesResponse } = usePaginatedHero(+page, +limit, category);

  // Obtiene los totales y estadísticas generales para mostrarlos en la página.
  const { data: summary } = useHeroSummary();


  return (
    <>
      <>
        {/* Encabezado principal de la página. */}
        <CustomJumbotron
          title="Universo de SuperHéroes"
          description="Descubre, explora y administra super héroes y villanos"
        />

        {/* Navegación jerárquica de la página actual. */}
        <CustomBreadcrumbs currentPage="Super Héroes" />

        {/* Resumen estadístico de los personajes. */}
        <HeroStats />

        {/* Navegación por categorías mediante pestañas controladas. */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all"
            onClick={() =>
                setSearchParams((prev) => {
                  prev.set('tab', 'all');
                  prev.set('category', 'all');
                  prev.set('page', '1');
                  return prev;
                })
              }
            >
              All Characters ({summary?.totalHeroes})
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className="flex items-center gap-2"
              onClick={() =>
                setSearchParams((prev) => {
                  prev.set('tab', 'favorites');
                  return prev;
                })
              }
            >
              Favorites (3)
            </TabsTrigger>
            <TabsTrigger value="heroes"
            onClick={() =>
                setSearchParams((prev) => {
                  prev.set('tab', 'heroes');
                  prev.set('category', 'hero');
                  prev.set('page', '1');
                  return prev;
                })
              }
            >
              Heroes ({summary?.heroCount})
            </TabsTrigger>
            <TabsTrigger
              value="villains"
              onClick={() =>
                setSearchParams((prev) => {
                  prev.set('tab', 'villains');
                  prev.set('category', 'villain');
                  prev.set('page', '1');
                  return prev;
                })
              }
            >
              Villains ({summary?.villainCount})
            </TabsTrigger>
          </TabsList>

          {/* Contenido correspondiente a cada categoría. */}
          <TabsContent value="all">
            {/* Lista de todos los personajes. */}
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
          <TabsContent value="favorites">
            {/* Lista de personajes favoritos. */}
            <h1>Favoritos!!!</h1>
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
          <TabsContent value="heroes">
            {/* Lista de superhéroes. */}
            <h1>Héroes</h1>
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
          <TabsContent value="villains">
            {/* Lista de villanos. */}
            <h1>Villanos</h1>
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
        </Tabs>

        {/* Controles de navegación entre páginas de resultados. */}
        <CustomPagination totalPages={heroesResponse?.pages ?? 1} />
      </>
    </>
  );
};
