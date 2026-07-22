import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Deals from "./pages/Deals";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Account from "./pages/Account";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";

import OrderTracking from "./pages/OrderTracking";
import OrderHistory from "./pages/OrderHistory";

import ScrollToTop from "./components/ScrolltoTop";


function App() {


  return (

    <BrowserRouter basename="/EcommerceREACTFrontend">


      <ScrollToTop />


      <Routes>


        <Route 
          path="/" 
          element={<MainLayout />}
        >



          <Route 
            index 
            element={<Home />} 
          />



          <Route 
            path="shop" 
            element={<Shop />} 
          />



          <Route 
            path="product/:id" 
            element={<ProductDetails />}
          />



          <Route 
            path="deals" 
            element={<Deals />} 
          />



          <Route 
            path="wishlist" 
            element={<Wishlist />} 
          />



          <Route 
            path="cart" 
            element={<Cart />} 
          />



          <Route 
            path="checkout" 
            element={<Checkout />} 
          />



          <Route 
            path="tracking/:id" 
            element={<OrderTracking />}
          />



          <Route 
            path="orders" 
            element={<OrderHistory />}
          />



          <Route 
            path="account" 
            element={<Account />} 
          />



        </Route>



      </Routes>


    </BrowserRouter>

  );

}


export default App;