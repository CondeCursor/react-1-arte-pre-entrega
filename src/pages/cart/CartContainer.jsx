import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import './CartContainer.css';

export const CartContainer = () => {
  const { cart, clear, eliminar, cartTotalPrice } = useContext(CartContext);
  const totalPrice = cartTotalPrice();

  // Validación: Si el carrito está vacío, mostramos una vista alternativa
  if (cart.length === 0) {
    return (
      <div className='body-cart'>
        <h2>Tu carrito está vacío</h2>
        <p>Parece que aún no has agregado productos.</p>
        <Link to='/'>
          <button>Ir a la tienda</button>
        </Link>
      </div>
    );
  }

  // Renderizado normal cuando hay productos
  return (
    <div className='body-cart'>
      {cart.map(({ id, img, title, price, quantity }) => (
        <article key={id} className='box-item-cart'>
          <section className='box-img-cart'>
            <img src={img} alt={title} />
          </section>
          <Link to={`/article/${id}`}>
            <p className='nombre'>Nombre: {title}</p>
          </Link>
          <p>Cantidad: {quantity}</p>
          <p className='precio'>Precio unitario: ${price}</p>
          <button onClick={() => eliminar(id)}>Eliminar producto</button>
        </article>
      ))}

      <div className='cart-summary'>
        <h2>Total de la compra: ${totalPrice}</h2>
        <button onClick={clear}>Vaciar carrito</button>
        <Link to='/checkout'>
          <button className='btn-checkout'>Terminar compra</button>
        </Link>
      </div>
    </div>
  );
};