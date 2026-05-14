import React from 'react'

import ReactDOM from 'react-dom/client'

import {
  BrowserRouter,
} from 'react-router-dom'

import App from './App'

import './index.css'

import CartProvider from './context/CartContext'

import {
  SearchProvider,
} from './context/SearchContext'

import {
  LocationProvider,
} from './context/LocationContext'

import {
  LanguageProvider,
} from './context/LanguageContext'


ReactDOM.createRoot(
  document.getElementById('root')
).render(

  <React.StrictMode>

    <BrowserRouter>

      <CartProvider>

        <SearchProvider>

          <LocationProvider>

            <LanguageProvider>

              <App />

              
            </LanguageProvider>

          </LocationProvider>

        </SearchProvider>

      </CartProvider>

    </BrowserRouter>

  </React.StrictMode>

)