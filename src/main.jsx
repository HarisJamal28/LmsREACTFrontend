import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SearchProvider from "./context/SearchContext";
import CartProvider from "./context/CartContext";
import OrderProvider from "./context/OrderContext";
import WishlistProvider from "./context/WishlistContext";
import UserProvider from "./context/UserContext";
import App from './App.jsx'

import "./styles/main.scss";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
      <SearchProvider>
        <WishlistProvider>
          <CartProvider>
      <OrderProvider>
      
      <App/>
      
      </OrderProvider>
      </CartProvider>
      </WishlistProvider>
      </SearchProvider>
      </UserProvider>
  </StrictMode>,
)
