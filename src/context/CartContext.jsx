import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartContextProvider = ({ children }) => {
  // Estado inicial que intenta recuperar el carrito desde localStorage
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('cart')) || []
  );

  const addToCart = (article) => {
    const validate = validateCart(article.id);
    if (validate) {
      // Si el artículo existe, actualizamos su cantidad
      let newCart = cart.map((element) => {
        if (element.id === article.id) {
          return {
            ...element,
            quantity: article.quantity,
          };
        } else {
          return element;
        }
      });

      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
    } else {
      // Si es nuevo, lo agregamos al array
      const updatedCart = [...cart, article];
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
  };

  const validateCart = (id) => {
    return cart.some((element) => element.id === id);
  };

  const clear = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  const eliminar = (id) => {
    let newCart = cart.filter((element) => element.id !== id);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  // Calcula el total de artículos (suma de las cantidades)
  const cartTotalArticles = () => {
    return cart.reduce((acc, element) => acc + element.quantity, 0);
  };

  // Calcula el precio total del carrito
  const cartTotalPrice = () => {
    return cart.reduce((acc, element) => acc + element.quantity * element.price, 0);
  };

  // Corrección: Devuelve 0 si el ítem no existe para evitar errores en otros componentes
  const cartTotalQuantityId = (id) => {
    const item = cart.find((element) => element.id === id);
    return item ? item.quantity : 0;
  };

  const dataCart = {
    cart,
    addToCart,
    eliminar,
    clear,
    cartTotalArticles,
    cartTotalPrice,
    cartTotalQuantityId,
  };

  return (
    <CartContext.Provider value={dataCart}>
      {children}
    </CartContext.Provider>
  );
};