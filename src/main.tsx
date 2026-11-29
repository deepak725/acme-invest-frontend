import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

import { ApolloProvider } from '@apollo/client';
import client from "./utils/apolloClient";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import 'bootstrap-icons/font/bootstrap-icons.css';

import "../src/assets/css/style.css";

import { HelmetProvider } from 'react-helmet-async';
import { UserProvider } from './context/userContext.tsx';
import { BrowserRouter } from 'react-router-dom';
import { MarketMindsetProvider } from './context/marketMindSetRecordContext.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
    <HelmetProvider>
      <UserProvider>
      <MarketMindsetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      </MarketMindsetProvider>
      </UserProvider>
      </HelmetProvider>
    </ApolloProvider>
  </React.StrictMode>,
)
