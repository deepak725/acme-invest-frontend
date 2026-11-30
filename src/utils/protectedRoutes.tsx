import React, { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../context/useUser';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const {user} = useUser();
    if(user.authStatus === 'checking') return null;
    return user.authStatus === 'loggedIn' ? <>{children}</> : <Navigate to="/sign-in" />;
};

export default ProtectedRoute;
