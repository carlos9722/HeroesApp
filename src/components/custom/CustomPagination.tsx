
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { useSearchParams } from 'react-router';

interface Props {
  totalPages: number;
}

export const CustomPagination = ({ totalPages }: Props) => {
  // Obtiene y permite actualizar los parámetros de paginación de la URL.
  const [searchParams, setSearchParams] = useSearchParams();

  // Recupera la página actual desde la URL y utiliza la página 1 si no existe.
  const queryPage = searchParams.get('page') ?? '1';

  // Convierte el parámetro a número y establece la primera página si no es válido.
  const page = isNaN(+queryPage) ? 1 : +queryPage;

  // Actualiza la página seleccionada, verificando que esté dentro del rango permitido.
  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    // Actualiza el parámetro page sin modificar los demás parámetros de la URL.
    searchParams.set('page', page.toString());

    setSearchParams(searchParams);
  };

  return (
    // Controles de navegación entre páginas.
    <div className="flex items-center justify-center space-x-2">
      {/* Deshabilita la navegación hacia atrás cuando se está en la primera página. */}
      <Button variant="outline" size="sm" disabled={page === 1} onClick={() => handlePageChange(page - 1)}>
        <ChevronLeft className="h-4 w-4" />
        Anteriores
      </Button>

      {/* Genera dinámicamente un botón para cada página disponible. */}
      {Array.from({ length: totalPages }).map((_, index) => (
        <Button
          key={index}
          variant={page === index + 1 ? 'default' : 'outline'}
          size="sm"
          onClick={() => handlePageChange(index + 1)}
        >
          {index + 1}
        </Button>
      ))}

      {/* Botón de página adicional, conservado como referencia. */}
      {/* <Button variant="outline" size="sm">
        2
      </Button> */}
      {/*
        Indicador visual para representar páginas omitidas.
        <Button variant="ghost" size="sm" disabled>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      */}

      {/* Deshabilita la navegación hacia delante cuando se está en la última página. */}
      <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => handlePageChange(page + 1)}>
        Siguientes
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};
