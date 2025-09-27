import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedTeacherRouteProps {
  children: React.ReactNode;
}

const ProtectedTeacherRoute = ({ children }: ProtectedTeacherRouteProps) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user?.role !== 'teacher') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedTeacherRoute; 