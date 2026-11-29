import React, { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../context/useUser';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const {user} = useUser();
    return user.isLoggedIn ? <>{children}</> : <Navigate to="/sign-in" />;
};

export default ProtectedRoute;
