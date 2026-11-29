import React, { ReactNode } from 'react';
import {  Navigate } from 'react-router-dom';
import { useUser } from '../context/useUser';

interface PublicRouteProps {
  children: ReactNode;
}

const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
   // Replace with your actual auth logic
    const{user} = useUser();
    return user.isLoggedIn ? <Navigate to="/" /> : <>{children}</>;
};

export default PublicRoute;
