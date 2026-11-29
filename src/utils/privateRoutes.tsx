import React, { ReactNode, useEffect } from 'react';
import {  Navigate } from 'react-router-dom';

interface PrivateRouteProps {
  children: ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
   // Replace with your actual auth logi
    useEffect(()=>{
        //Dev purporse only
    },[]);
    return localStorage.getItem("jwt") ? <>{children}</> : <Navigate to="/" /> ;
};

export default PrivateRoute;
