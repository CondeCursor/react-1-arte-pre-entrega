import { createContext, useState } from 'react';
export const CartContext = createContext();
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const agregarAlCarrito = (item, cantidad) => {
        const productoAgregado = { ...item, cantidad };
        const nuevoCarrito = [...cart];
        
        const estaEnElCarrito = nuevoCarrito.find((producto) => producto.id === productoAgregado.id);

        if (estaEnElCarrito) {
            estaEnElCarrito.cantidad += cantidad;
        } else {
            nuevoCarrito.push(productoAgregado);
        }
        setCart(nuevoCarrito);
    };

    const cantidadCarrito = () => {
        return cart.reduce((acc, prod) => acc + prod.cantidad, 0);
    };

    const totalPrecio = () => {
        return cart.reduce((acc, prod) => acc + (prod.precio * prod.cantidad), 0);
    };

    const vaciarCarrito = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider value={{ 
            cart, 
            agregarAlCarrito, 
            cantidadCarrito, 
            totalPrecio, 
            vaciarCarrito 
        }}>
            {children}
        </CartContext.Provider>
    );
};