import { Link } from 'react-router-dom';

export const Checkout = ({ sendForm, saveUserData, orderId, isLoading }) => {
  return (
    <div className="checkout-container" style={{ padding: '20px' }}>
      {orderId ? (
        // Pantalla de confirmación tras una compra exitosa
        <div className="success-message">
          <h1>¡Muchas gracias por su compra!</h1>
          <p>Su número de orden es: <strong>{orderId}</strong></p>
          <Link to="/">
            <button>Volver al inicio</button>
          </Link>
        </div>
      ) : (
        // Formulario de compra
        <form onSubmit={sendForm}>
          <h2>Finalizar Compra</h2>
          
          <input 
            type="text" 
            placeholder="Nombre" 
            onChange={saveUserData} 
            name="nombre" 
            required 
          />
          <input 
            type="text" 
            placeholder="Apellido" 
            onChange={saveUserData} 
            name="apellido" 
            required 
          />
          <input 
            type="number" 
            placeholder="Teléfono" 
            onChange={saveUserData} 
            name="telefono" 
            required 
          />
          <input 
            type="email" 
            placeholder="e-mail" 
            onChange={saveUserData} 
            name="email" 
            required 
          />
          
          {/* Botón desactivado mientras isLoading es true */}
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Procesando..." : "Comprar ahora"}
          </button>
        </form>
      )}
    </div>
  );
};//