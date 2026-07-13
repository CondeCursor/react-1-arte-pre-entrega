import { useState, useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { collection, addDoc, writeBatch, documentId, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { db } from '../../services/firebaseConfig'; 

export const Checkout = () => {
    const { cart, totalPrecio, vaciarCarrito } = useContext(CartContext);
    const [orderId, setOrderId] = useState(null);
    const [loading, setLoading] = useState(false); 
    const [comprador, setComprador] = useState({
        nombre: '',
        telefono: '',
        email: ''
    });

    const manejarInput = (e) => {
        setComprador({
            ...comprador,
            [e.target.name]: e.target.value
        });
    };

    const generarOrden = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Preparamos la orden
            const objOrden = {
                comprador: comprador,
                items: cart,
                total: totalPrecio(),
                fecha: Timestamp.fromDate(new Date()) 
            };

            // 2. Inicializamos el Batch y un array para productos sin stock
            const batch = writeBatch(db);
            const outOfStock = [];

            // 3. Obtenemos los IDs de los productos en el carrito
            const ids = cart.map(prod => prod.id);

            // 4. Buscamos esos productos específicos en nuestra base de datos
            const productosRef = collection(db, "productos");
            const productosFiltrados = query(productosRef, where(documentId(), "in", ids));
            const productosEnFirestore = await getDocs(productosFiltrados);

            // 5. Verificamos el stock de cada producto
            const { docs } = productosEnFirestore;

            docs.forEach(doc => {
                const dataDoc = doc.data();
                const stockDb = dataDoc.stock;

                // Buscamos cuántos quiere el usuario de este producto
                const productoAgregadoAlCarrito = cart.find(prod => prod.id === doc.id);
                const prodQuantity = productoAgregadoAlCarrito?.cantidad;

                // 6. Comparamos stock
                if (stockDb >= prodQuantity) {
                    // Si hay stock, preparamos la actualización (resta) en el batch
                    batch.update(doc.ref, { stock: stockDb - prodQuantity });
                } else {
                    // Si NO hay stock, lo empujamos al array de outOfStock
                    outOfStock.push({ id: doc.id, ...dataDoc });
                }
            });

            // 7. Decisión final: ¿Se hace la compra o no?
            if (outOfStock.length === 0) {
                // Todo tiene stock: Ejecutamos el batch y creamos la orden
                await batch.commit();
                const orderRef = collection(db, "orders");
                const orderAdded = await addDoc(orderRef, objOrden);
                
                setOrderId(orderAdded.id);
                vaciarCarrito();
            } else {
                // Algo falló: no hay stock de algún producto
                console.error("Hay productos que están fuera de stock");
                alert("Algunos productos no tienen el stock suficiente.");
            }

        } catch (error) {
            console.error("Hubo un error en la generación de la orden", error);
        } finally {
            setLoading(false);
        }
    };

    // Vistas condicionales (Cargando o Ticket generado)
    if (loading) {
        return <h2>Se está generando su orden...</h2>;
    }

    if (orderId) {
        return <div><h2>¡Gracias por tu compra! Tu número de ticket es: {orderId}</h2></div>;
    }

    return (
        <div>
            <h2>Finalizar Compra</h2>
            <form onSubmit={generarOrden}>
                <input type="text" name="nombre" placeholder="Nombre" onChange={manejarInput} required />
                <input type="tel" name="telefono" placeholder="Teléfono" onChange={manejarInput} required />
                <input type="email" name="email" placeholder="Email" onChange={manejarInput} required />
                
                <button type="submit" disabled={cart.length === 0}>Generar Orden</button>
            </form>
        </div>
    );
};