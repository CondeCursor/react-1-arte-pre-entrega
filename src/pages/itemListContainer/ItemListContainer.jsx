import { useParams } from 'react-router-dom';
import { ItemList } from './ItemList';
import { useEffect, useState } from 'react';
import { Loader } from '../../components/loader/Loader';
import { dataBase } from '../../fireBaseConfig';
import { collection, getDocs, query, where } from 'firebase/firestore';

export const ItemListContainer = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { category } = useParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    setIsLoading(true);

    // Asegúrate de que el nombre de la colección sea 'articles' (o como se llame en tu Firebase)
    const articleCollection = collection(dataBase, 'articles');
    
    const ask = category 
      ? query(articleCollection, where('category', '==', category)) 
      : articleCollection;

    getDocs(ask)
      .then((res) => {
        const arrayDecrypted = res.docs.map((element) => ({ 
          ...element.data(), 
          id: element.id 
        }));
        setItems(arrayDecrypted);
      })
      .catch((error) => {
        console.error("Error al obtener los artículos: ", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [category]);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        // AQUÍ PASAMOS LOS DATOS COMO LA PROP "items"
        <ItemList items={items} />
      )}
    </>
  );
};