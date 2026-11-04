/**
 * Representa la estructura de un héroe dentro de la aplicación.
 * Define las propiedades que debe tener cada héroe recibido desde la API.
 */
export interface Hero {
  id: string; // Identificador único del héroe.
  name: string; // Nombre del héroe.
  slug: string; // Identificador legible utilizado en las URLs.
  alias: string; // Nombre alternativo o identidad conocida del héroe.
  powers: string[]; // Lista de poderes o habilidades del héroe.
  description: string; // Descripción general del héroe.
  strength: number; // Nivel de fuerza.
  intelligence: number; // Nivel de inteligencia.
  speed: number; // Nivel de velocidad.
  durability: number; // Nivel de resistencia física.
  team: string; // Equipo al que pertenece el héroe.
  image: string; // URL o ruta de la imagen del héroe.
  firstAppearance: string; // Fecha o referencia de su primera aparición.
  status: string; // Estado actual del héroe.
  category: string; // Categoría a la que pertenece.
  universe: string; // Universo al que pertenece el héroe.
}