import React, { useContext, useState } from 'react';
import { Checkout } from './Checkout';
import { CartContext } from '../../context/CartContext';
import { dataBase } from '../../fireBaseConfig';
import { addDoc, collection, updateDoc, doc, getDoc } from 'firebase/firestore'; // IMPORTANTE: Agregamos getDoc

export const CheckoutContainer = () => {
  const [userData, setUserData] = useState({ 
    nombre: '', 
    apellido: '', 
    telefono: '', 
    email: '' 
  });
  
  const [orderId, setOrderId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { cart, cartTotalPrice, clear } = useContext(CartContext);
  const totalPrice = cartTotalPrice();

  const sendForm = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const order = {
      buyer: userData,
      items: cart,
      total: totalPrice,
      date: new Date()
    };

    try {
      // 1. Guardamos la orden en Firebase
      const ordersCollection = collection(dataBase, 'orders');
      const res = await addDoc(ordersCollection, order);
      
      // 2. Actualizamos el stock verificando el stock actual real en la base de datos
      const updateStockPromises = cart.map(async (item) => {
        const docReference = doc(dataBase, 'articles', item.id);
        
        // Obtenemos el documento actualizado para evitar errores de desfase
        const itemSnapshot = await getDoc(docReference);
        const currentStock = itemSnapshot.data().stock;

        return updateDoc(docReference, { 
          stock: currentStock - item.quantity 
        });
      });

      await Promise.all(updateStockPromises);

      // 3. Finalizamos el proceso
      setOrderId(res.id);
      clear(); 
      
    } catch (error) {
      console.error("Error al procesar la compra: ", error);
      alert("Hubo un error al procesar tu compra. Por favor, intenta nuevamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const saveUserData = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  return (
    <Checkout
      orderId={orderId}
      sendForm={sendForm}
      saveUserData={saveUserData}
      isLoading={isLoading}
    />
  );
};