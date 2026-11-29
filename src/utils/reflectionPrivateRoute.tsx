import React, { ReactNode } from 'react';
import {  Navigate } from 'react-router-dom';
import { useMarketMindsetRecord } from '../context/useMarketMindsetRecord';

interface PrivateRouteProps {
  children: ReactNode;
}

const ReflectionPrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
   // Replace with your actual auth logi
   const{marketMindset} = useMarketMindsetRecord();
   
    return marketMindset.id ? <>{children}</> : <Navigate to="/" /> ;
};

export default ReflectionPrivateRoute;
