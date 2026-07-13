import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

export const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    // Mientras Firebase comprueba si hay una sesión activa
    if (loading) return <div style={{ textAlignment: 'center', marginTop: '50px' }}>Cargando...</div>;

    // Si no hay un usuario autenticado, lo mandamos al login
    if (!user) {
        return <Navigate to="/login" />;
    }

    // Si el usuario existe, lo dejamos pasar al componente protegido
    return children;
};