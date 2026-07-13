import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from "firebase/firestore"; 
import { app } from "../services/firebaseConfig";
import { db, auth } from "../services/firebaseConfig";

export const ProductosNacionalesDetalle = () => {
    const [prod, setItem] = useState(null);
    const { id } = useParams(); 

    useEffect(() => {
        if (id) {
                    const docRef = doc(db, "Productos nacionales", id);

            getDoc(docRef)
                .then((resp) => {
                    if (resp.exists()) { 
                        setItem({ ...resp.data(), id: resp.id });
                    } else {
                        console.log("No se encontró el producto en la base de datos");
                    }
                })
                .catch(error => console.log("Error al consultar el detalle:", error));
        }
    }, [id]); 

    return (
        <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            {prod ? (
                <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    <h2>{prod.nombre}</h2>
                    {prod.imagen && <img src={prod.imagen} alt={prod.nombre} style={{ width: '100%', maxHeight: '300px', objectFit: 'contain', margin: '15px 0' }} />}
                    <p style={{ fontSize: '18px', fontWeight: 'bold' }}>Precio: ${prod.precio}</p>
                    <p>Stock disponible: {prod.stock} unidades</p>
                </div>
            ) : (
                <p>Cargando información del producto...</p>
            )}
        </div>
    );
};