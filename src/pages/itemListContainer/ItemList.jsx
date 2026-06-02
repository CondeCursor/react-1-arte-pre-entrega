import { ProductCardConteiner } from '../../components/productCard/ProductCardContainer';
import './ItemList.css';

// AHORA RECIBIMOS "items" EN LUGAR DE "stock"
export const ItemList = ({ items }) => {
  
  // Si no hay productos, mostramos un mensaje amigable
  if (!items || items.length === 0) {
    return (
      <div className='box-articles'>
        <h2>No se encontraron productos disponibles.</h2>
      </div>
    );
  }

  return (
    <div className='box-articles'>
      {/* Mapeamos sobre "items" */}
      {items.map(({ id, title, price, img, description }) => {
        return (
          <ProductCardConteiner
            key={id}
            img={img}
            title={title}
            price={price}
            description={description}
            id={id}
          />
        );
      })}
    </div>
  );
};