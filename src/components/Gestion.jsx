import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db, auth } from "../services/firebaseConfig";
export const Gestion = () => {
    const [productos, setProductos] = useState([]);
    
    const [productoAEditar, setProductoAEditar] = useState(null);

    const estadoInicialForm = {
        nombre: '',
        precio: '',
        stock: '',
        imagen: ''
    };

    const [datosForm, setDatosForm] = useState(estadoInicialForm);

    const obtenerProductos = async () => {
        try {
            const colRef = collection(db, "Productos nacionales");
            const snapshot = await getDocs(colRef);
            const listaProds = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
            setProductos(listaProds);
        } catch (error) {
            console.error("Error al traer la lista de productos:", error);
        }
    };

    useEffect(() => {
        obtenerProductos();
    }, []);

 
    useEffect(() => {
        if (productoAEditar) {
            setDatosForm({
                nombre: productoAEditar.nombre,
                precio: productoAEditar.precio,
                stock: productoAEditar.stock,
                imagen: productoAEditar.imagen || ''
            });
        } else {
            setDatosForm(estadoInicialForm);
        }
    }, [productoAEditar]);

    const manejarCambio = (e) => {
        setDatosForm({
            ...datosForm,
            [e.target.name]: e.target.value
        });
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();

        const productoData = {
            nombre: datosForm.nombre.trim(),
            precio: Number(datosForm.precio),
            stock: Number(datosForm.stock),
            imagen: datosForm.imagen.trim() || 'https://via.placeholder.com/150'
        };

        try {
            if (productoAEditar) {

                const docRef = doc(db, "Productos nacionales", productoAEditar.id);
                await updateDoc(docRef, productoData);
                alert("¡Producto actualizado con éxito!");
                setProductoAEditar(null); 
            } else {
                const colRef = collection(db, "Productos nacionales");
                await addDoc(colRef, productoData);
                alert("¡Producto creado con éxito!");
            }

            obtenerProductos(); 
        } catch (error) {
            console.error("Error al procesar la operación en Firebase:", error);
            alert("Hubo un error al guardar los cambios.");
        }
    };

    const manejarEliminar = async (id) => {
        const confirmar = window.confirm("¿Estás seguro de que deseas eliminar permanentemente este producto?");
        if (!confirmar) return;

        try {
            const docRef = doc(db, "Productos nacionales", id);
            await deleteDoc(docRef);
            alert("Producto eliminado exitosamente.");
            
            if (productoAEditar && productoAEditar.id === id) {
                setProductoAEditar(null);
            }
            
            obtenerProductos(); 
        } catch (error) {
            console.error("Error al eliminar el producto:", error);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
            <h2>Panel de Gestión de Inventario (Admin)</h2>
            
            {/* FORMULARIO DINÁMICO (CREAR / EDITAR) */}
            <form onSubmit={manejarEnvio} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
                
                {/* Título dinámico usando operador ternario */}
                <h3>{productoAEditar ? `Editando: ${productoAEditar.nombre}` : 'Agregar Nuevo Producto'}</h3>
                
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Nombre del Producto:</label>
                    {/* Validación obligatoria con 'required' */}
                    <input 
                        type="text" 
                        name="nombre" 
                        value={datosForm.nombre} 
                        onChange={manejarCambio} 
                        style={{ width: '100%', padding: '8px' }} 
                        required 
                    />
                </div>
                
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Precio ($):</label>
                    {/ Validación numérica restrictiva con 'min="1"' */}
                    <input 
                        type="number" 
                        name="precio" 
                        value={datosForm.precio} 
                        onChange={manejarCambio} 
                        style={{ width: '100%', padding: '8px' }} 
                        min="1" 
                        required 
                    />
                </div>
                
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Stock:</label>
                    {/* Validación de stock mínimo con 'min="0"' */}
                    <input 
                        type="number" 
                        name="stock" 
                        value={datosForm.stock} 
                        onChange={manejarCambio} 
                        style={{ width: '100%', padding: '8px' }} 
                        min="0" 
                        required 
                    />
                </div>
                
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>URL de la Imagen:</label>
                    <input 
                        type="text" 
                        name="imagen" 
                        value={datosForm.imagen} 
                        onChange={manejarCambio} 
                        style={{ width: '100%', padding: '8px' }} 
                        placeholder="https://ejemplo.com/imagen.jpg" 
                    />
                </div>

                {/* Vista previa de la imagen actual si estamos editando */}
                {productoAEditar && datosForm.imagen && (
                    <div style={{ marginTop: '10px' }}>
                        <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#55px' }}>Vista previa de imagen actual:</p>
                        <img src={datosForm.imagen} alt="Previsualización" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #ccc' }} />
                    </div>
                )}

                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    {/* Botón de envío dinámico */}
                    <button type="submit" style={{ flex: 1, padding: '10px', backgroundColor: productoAEditar ? '#007bff' : '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                        {productoAEditar ? 'Guardar Cambios (Actualizar)' : 'Crear Producto'}
                    </button>

                    {/* Botón para cancelar la edición y limpiar el formulario (UX) */}
                    {productoAEditar && (
                        <button type="button" onClick={() => setProductoAEditar(null)} style={{ padding: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            Cancelar
                        </button>
                    )}
                </div>
            </form>

            {/* TABLA / LISTA DE PRODUCTOS CON ACCIONES */}
            <h3>Productos Disponibles en Tienda</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {productos.map(prod => (
                    <li key={prod.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', borderBottom: '1px solid #eee', backgroundColor: '#fff', marginBottom: '5px', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                        <div>
                            <strong>{prod.nombre}</strong> — ${prod.precio} <span style={{ color: '#666', fontSize: '14px' }}>(Disponibles: {prod.stock})</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {/* Botón para activar el modo edición */}
                            <button onClick={() => setProductoAEditar(prod)} style={{ backgroundColor: '#ffc107', color: '#212529', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                                Editar
                            </button>
                            {/* Botón para eliminar */}
                            <button onClick={() => manejarEliminar(prod.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}>
                                Eliminar
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};