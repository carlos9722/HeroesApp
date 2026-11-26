
import { useParams } from 'react-router';

export const HeroPage = () => {
  // Obtiene el identificador del héroe definido en los parámetros de la URL.
  const { idSlug = '' } = useParams();

  return <div>HeroPage</div>;
};

export default HeroPage;
