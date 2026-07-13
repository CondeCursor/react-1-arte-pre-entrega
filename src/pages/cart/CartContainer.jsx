import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    // Agregar producto al carrito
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

    // Eliminar un producto específico por su ID
    const eliminarProducto = (id) => {
        const carritoActualizado = cart.filter((producto) => producto.id !== id);
        setCart(carritoActualizado);
    };

    // Vaciar todo el carrito
    const vaciarCarrito = () => {
        setCart([]);
    };

    // Calcular cantidad total de productos
    const cantidadCarrito = () => {
        return cart.reduce((acc, prod) => acc + prod.cantidad, 0);
    };

    // Calcular precio total de la compra
    const totalPrecio = () => {
        return cart.reduce((acc, prod) => acc + (prod.precio * prod.cantidad), 0);
    };

    return (
        <CartContext.Provider value={{ 
            cart, 
            agregarAlCarrito, 
            eliminarProducto, 
            vaciarCarrito, 
            cantidadCarrito, 
            totalPrecio 
        }}>
            {children}
        </CartContext.Provider>
    );
};