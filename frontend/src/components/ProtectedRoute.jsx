import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="loading-screen"><div className="loading-spinner"></div></div>;
  if (!user) return <Navigate to="/login" />;
  if (requiredRole && user.role?.toLowerCase() !== requiredRole.toLowerCase()) {
    return <Navigate to="/dashboard" />;
  }
  return children;
};

export default ProtectedRoute;
