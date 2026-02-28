import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Addproducts from "./pages/Addproducts";
import Auth from "./pages/Auth";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/home" element={<ProtectedRoute element={<Home />} />} />
        <Route path="/products" element={<ProtectedRoute element={<Products />} />} />
        <Route path="/addproducts" element={<ProtectedRoute element={<Addproducts />} />} />
        <Route path="/addproducts/:id" element={<ProtectedRoute element={<Addproducts />} />} />
      </Routes>
    </>
  );
};

export default App;
