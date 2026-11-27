
import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { SearchControls } from './ui/SearchControls';
import { CustomBreadcrumbs } from '@/components/custom/CustomBreadcrumbs';
import { useSearchParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { searchHeroesAction } from '@/heroes/actions/search-heros.action';
import { HeroGrid } from '@/heroes/components/HeroGrid';

export const SearchPage = () => {

  // Obtiene los parámetros de búsqueda establecidos en la URL.
  const [searchParams] = useSearchParams();

  // Recupera los filtros de búsqueda; utiliza undefined si no están definidos.
  const name = searchParams.get('name') ?? undefined;
  const strength = searchParams.get('strength') ?? undefined;

  // Ejecuta la búsqueda de héroes y administra sus resultados mediante React Query.
  const { data: heroes = [] } = useQuery({
    // Identifica cada consulta según los filtros aplicados.
    queryKey: ['search', { name, strength }],

    // Ejecuta la acción encargada de buscar héroes según los filtros.
    queryFn: () => searchHeroesAction({ name, strength }),

    staleTime: 1000 * 60 * 5, // Mantiene los datos frescos durante 5 minutos.
  });

  return (
    <>
      {/* Encabezado principal de la página de búsqueda. */}
      <CustomJumbotron
        title="Búsqueda de SuperHéroes"
        description="Descubre, explora y administra super héroes y villanos"
      />

      {/* Muestra la ubicación actual dentro de la navegación. */}
      <CustomBreadcrumbs
        currentPage="Buscador de héroes"
      />

      {/* Resumen estadístico de los personajes. */}
      <HeroStats />

      {/* Controles para buscar y filtrar personajes. */}
      <SearchControls />

      {/* Muestra los resultados obtenidos de la búsqueda. */}
      <HeroGrid heroes={heroes} />
    </>
  );
};

export default SearchPage;
