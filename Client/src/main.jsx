import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from './User/Components/Cartcontext';
import { WishlistProvider } from './User/Components/Wishlistcontext';
import {SearchProvider} from './User/Components/Searchcontext';


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
      <SearchProvider>
     <CartProvider>
      <WishlistProvider>
      <App />
      </WishlistProvider>
      </CartProvider>
      </SearchProvider>
      </BrowserRouter>
  </StrictMode>,
)
