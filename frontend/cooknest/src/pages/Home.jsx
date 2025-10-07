import { useLoaderData } from 'react-router-dom';
import SearchPanel from '../components/SearchPanel';

export default function Home() {
  const allRecipes = useLoaderData();

  return (
    <>
      <div className='bg'></div>
      <div className='recipe'>
        <SearchPanel externalRecipes={allRecipes} />
      </div>
    </>
  );
}
