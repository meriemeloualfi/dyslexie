import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedStudentRouteProps {
  children: React.ReactNode;
}

const ProtectedStudentRoute = ({ children }: ProtectedStudentRouteProps) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user?.role !== 'student') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedStudentRoute; 