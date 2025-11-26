import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import ScrollToTop from "./components/ScrollToTop";
// Page Components
import Feed from "./pages/Feed";
import Video from "./pages/Video";
import News from "./pages/News";
import People from "./pages/People";
import Post from "./pages/Post";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Marketplace from "./pages/Marketplace";
import Cart from "./pages/Cart";
import PostDetail from "./pages/PostDetail";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import AddProduct from "./pages/AddProduct";
import MyProducts from "./pages/MyProducts";
import UpdateProduct from "./pages/UpdateProduct";
import ViewNews from "./pages/ViewNews";
import SingleProduct from "./pages/SingleProduct";

function App() {
  return (
    <Router>
      <div className="m-3">
        <ScrollToTop />
        <NavBar />
        <Routes>
          <Route path="/" element={<Marketplace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<ViewNews />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/video" element={<Video />} />
          <Route path="/people" element={<People />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/post" element={<Post />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/my-products" element={<MyProducts />} />
          <Route path="/product/update/:id" element={<UpdateProduct />} />
          <Route path="/product/single/:id" element={<SingleProduct />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
