// Componentes de UI reutilizables (shadcn/ui)
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// Función que hace la petición del héroe al backend
import { getHeroAction } from '@/heroes/actions/get-hero.action';
// TanStack Query: maneja peticiones, caché y estados de carga/error
import { useQuery } from '@tanstack/react-query';
// Íconos
import { Shield, Zap, Brain, Gauge, Users, Star, Award } from 'lucide-react';
// useParams lee la URL; Navigate redirige a otra ruta
import { Navigate, useParams } from 'react-router';

/**
 * Página de detalle de un héroe.
 * Flujo: lee el slug de la URL -> pide los datos -> muestra
 * banner superior + pestañas (estadísticas, poderes, equipo e información).
 */
export const HeroPage = () => {
  // Obtiene el identificador del héroe definido en los parámetros de la URL.
  const { idSlug = '' } = useParams();

  // useQuery ejecuta la petición y nos entrega el resultado.
  // - queryKey: "nombre" único en caché; si idSlug cambia, se vuelve a pedir.
  // - queryFn: función que trae los datos.
  // - retry: false -> si falla, no reintenta (así redirigimos de inmediato).
  const { data: superheroData, isError } = useQuery({
    queryKey: ['heroes', idSlug],
    queryFn: () => getHeroAction(idSlug),
    retry: false,
  });

  // Si la petición falló (ej. héroe inexistente), volvemos al inicio.
  if (isError) {
    return <Navigate to="/" />;
  }

  // Mientras no lleguen los datos mostramos un mensaje de carga.
  // Después de este punto, superheroData ya tiene valor seguro.
  if (!superheroData) {
    return <h3>Loading...</h3>;
  }

  // Poder total = suma de las 4 estadísticas (cada una va de 0 a 10).
  const totalPower =
    superheroData.strength +
    superheroData.intelligence +
    superheroData.speed +
    superheroData.durability;
  // Promedio de las 4 estadísticas, convertido a porcentaje (0-100).
  const averagePower = Math.round((totalPower / 4) * 10);

  // Devuelve la clase de color (Tailwind) según el estado del héroe.
  // toLowerCase() evita problemas con mayúsculas/minúsculas.
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'activo':
        return 'bg-green-500';
      case 'inactivo':
        return 'bg-gray-500';
      case 'retirado':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  // Igual que la anterior, pero según la categoría (héroe, villano...).
  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'héroe':
        return 'bg-blue-500';
      case 'villano':
        return 'bg-red-500';
      case 'antihéroe':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner superior: imagen, nombre, etiquetas y nivel de poder */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Imagen del héroe (usa un placeholder si no tiene imagen) */}
            <div className="relative">
              <img
                src={superheroData.image || '/placeholder.svg'}
                alt={superheroData.alias}
                width={200}
                height={200}
                className="rounded-full border-4 border-white/20 shadow-2xl"
              />
              <div className="absolute -top-2 -right-2">
                <div className="bg-yellow-400 text-black rounded-full p-2">
                  <Star className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Textos principales: etiquetas, alias, nombre y descripción */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                <Badge
                  className={`${getCategoryColor(
                    superheroData.category
                  )} text-white`}
                >
                  {superheroData.category}
                </Badge>
                <Badge
                  className={`${getStatusColor(
                    superheroData.status
                  )} text-white`}
                >
                  {superheroData.status}
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-white/20 text-white border-white/30"
                >
                  {superheroData.universe}
                </Badge>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-2">
                {superheroData.alias}
              </h1>
              <p className="text-xl text-blue-200 mb-4">{superheroData.name}</p>
              <p className="text-lg text-gray-300 max-w-2xl">
                {superheroData.description}
              </p>
            </div>

            {/* Nivel de poder: porcentaje + 5 estrellas */}
            <div className="text-center">
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold text-yellow-400">
                  {averagePower}%
                </div>
                <div className="text-sm text-gray-300">Nivel de Poder</div>
                <div className="flex justify-center mt-2">
                  {/* Crea 5 estrellas; cada una vale 20%.
                      Se pintan de amarillo las que quepan en el promedio. */}
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(averagePower / 20)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal: pestañas (solo se muestra el contenido de la activa) */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="stats" className="w-full">
          {/* Botones de las pestañas; cada "value" enlaza con su TabsContent */}
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="stats" className="flex items-center gap-2">
              <Gauge className="w-4 h-4" />
              Estadísticas
            </TabsTrigger>
            <TabsTrigger value="powers" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Poderes
            </TabsTrigger>
            <TabsTrigger value="team" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Equipo
            </TabsTrigger>
            <TabsTrigger value="info" className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              Información
            </TabsTrigger>
          </TabsList>

          {/* Pestaña 1: Estadísticas */}
          <TabsContent value="stats" className="space-y-6">
            {/* Las 4 tarjetas siguen la misma estructura: ícono, título, valor y barra.
                Progress espera 0-100 y las estadísticas van de 0-10, por eso se multiplica por 10. */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Fuerza */}
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="bg-red-100 p-3 rounded-full">
                      <Zap className="w-8 h-8 text-red-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Fuerza</h3>
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    {superheroData.strength}
                  </div>
                  <Progress
                    value={superheroData.strength * 10}
                    className="h-2"
                  />
                </CardContent>
              </Card>

              {/* Inteligencia */}
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="bg-purple-100 p-3 rounded-full">
                      <Brain className="w-8 h-8 text-purple-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Inteligencia</h3>
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {superheroData.intelligence}
                  </div>
                  <Progress
                    value={superheroData.intelligence * 10}
                    className="h-2"
                  />
                </CardContent>
              </Card>

              {/* Velocidad */}
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="bg-yellow-100 p-3 rounded-full">
                      <Gauge className="w-8 h-8 text-yellow-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Velocidad</h3>
                  <div className="text-3xl font-bold text-yellow-600 mb-2">
                    {superheroData.speed}
                  </div>
                  <Progress value={superheroData.speed * 10} className="h-2" />
                </CardContent>
              </Card>

              {/* Resistencia */}
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="bg-green-100 p-3 rounded-full">
                      <Shield className="w-8 h-8 text-green-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Resistencia</h3>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {superheroData.durability}
                  </div>
                  <Progress
                    value={superheroData.durability * 10}
                    className="h-2"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Comparación de habilidades: mismas 4 estadísticas en barras más grandes,
                una debajo de otra, para compararlas fácilmente */}
            <Card>
              <CardHeader>
                <CardTitle>Comparación de Habilidades</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-24 text-sm font-medium">Fuerza</div>
                    <div className="flex-1">
                      <Progress
                        value={superheroData.strength * 10}
                        className="h-4"
                      />
                    </div>
                    <div className="w-12 text-right font-bold">
                      {superheroData.strength}/10
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-24 text-sm font-medium">Inteligencia</div>
                    <div className="flex-1">
                      <Progress
                        value={superheroData.intelligence * 10}
                        className="h-4"
                      />
                    </div>
                    <div className="w-12 text-right font-bold">
                      {superheroData.intelligence}/10
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-24 text-sm font-medium">Velocidad</div>
                    <div className="flex-1">
                      <Progress
                        value={superheroData.speed * 10}
                        className="h-4"
                      />
                    </div>
                    <div className="w-12 text-right font-bold">
                      {superheroData.speed}/10
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-24 text-sm font-medium">Resistencia</div>
                    <div className="flex-1">
                      <Progress
                        value={superheroData.durability * 10}
                        className="h-4"
                      />
                    </div>
                    <div className="w-12 text-right font-bold">
                      {superheroData.durability}/10
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pestaña 2: Poderes */}
          <TabsContent value="powers">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  Superpoderes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Recorre la lista de poderes y pinta una tarjeta por cada uno.
                      "key" ayuda a React a identificar cada elemento de la lista. */}
                  {superheroData.powers.map((power, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-500 p-2 rounded-full">
                          <Zap className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-medium text-blue-900">
                          {power}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pestaña 3: Equipo */}
          <TabsContent value="team">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-6 h-6 text-green-500" />
                  Afiliación de Equipo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="bg-green-100 p-6 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-700 mb-2">
                    {superheroData.team}
                  </h3>
                  <p className="text-gray-600">
                    Miembro activo del equipo de superhéroes más poderoso
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pestaña 4: Información general (dos tarjetas lado a lado) */}
          <TabsContent value="info">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Datos personales */}
              <Card>
                <CardHeader>
                  <CardTitle>Detalles Personales</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Nombre Real:</span>
                    <span className="font-semibold">{superheroData.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Alias:</span>
                    <span className="font-semibold">{superheroData.alias}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Categoría:</span>
                    <Badge
                      className={`${getCategoryColor(
                        superheroData.category
                      )} text-white`}
                    >
                      {superheroData.category}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Estado:</span>
                    <Badge
                      className={`${getStatusColor(
                        superheroData.status
                      )} text-white`}
                    >
                      {superheroData.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Datos del universo */}
              <Card>
                <CardHeader>
                  <CardTitle>Información del Universo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Universo:</span>
                    <span className="font-semibold">
                      {superheroData.universe}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Primera Aparición:</span>
                    <span className="font-semibold">
                      {superheroData.firstAppearance}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Años Activo:</span>
                    <span className="font-semibold">
                      {/* Año actual menos el año de primera aparición.
                          parseInt convierte el texto (ej. "1962") en número. */}
                      {new Date().getFullYear() -
                        Number.parseInt(superheroData.firstAppearance)}{' '}
                      años
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default HeroPage;