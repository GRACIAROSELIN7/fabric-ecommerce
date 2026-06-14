import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import {
  Home,
  Products,
  Product,
  AboutPage,
  ContactPage,
  Cart,
  Login,
  Register,
  Checkout,
  PageNotFound,
} from "./pages";

import TshirtCustomizer from "./components/TshirtCustomizer";   // ✅ FIX HERE
import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <BrowserRouter>
      <Provider store={store}>
        <ScrollToTop>
          <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Products />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/customize" element={<TshirtCustomizer />} />  {/* FIXED */}
            <Route path="*" element={<PageNotFound />} />

          </Routes>
        </ScrollToTop>
      </Provider>

      <Toaster />
    </BrowserRouter>
  );
};

export default App;