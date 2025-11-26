import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const MyProducts = () => {
  const { authFetch } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await authFetch("/product/list");
      const data = await res.json();
      if (data.success) {
        setProducts(data.data || []);
      } else {
        setMessage(data.message || "Failed to load products");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error loading products");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    if (!window.confirm("Are you sure you want to remove this product?")) {
      return;
    }

    try {
      const res = await authFetch(`/product/remove/${productId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setMessage("Product removed successfully!");
        setProducts(products.filter((p) => p._id !== productId));
      } else {
        setMessage(data.message || "Failed to remove product");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error removing product");
    }
  };

  const filteredProducts = products.filter((product) => {
    if (filter === "all") return true;
    return product.category === filter;
  });

  const categories = [
    "all",
    "Vegetables",
    "Fruits",
    "Grains",
    "Dairy",
    "Livestock",
    "Equipment",
    "Seeds",
    "Fertilizers",
    "Other",
  ];

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          MY PRODUCTS
        </h1>

        {message && (
          <div
            className={`border-4 ${
              message.includes("successfully")
                ? "border-green-600 bg-green-100 text-green-700"
                : "border-red-600 bg-red-100 text-red-700"
            } px-4 py-3 font-bold mb-6 text-center`}
          >
            {message}
          </div>
        )}

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex gap-4">
            <Link
              to="/add-product"
              className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-extrabold hover:bg-green-400 transition-all hover:-translate-y-1"
            >
              ADD NEW
            </Link>
            <button
              onClick={loadProducts}
              className="bg-gray-300 border-4 border-gray-950 px-6 py-3 font-extrabold hover:bg-gray-400 transition-all hover:-translate-y-1"
            >
              REFRESH
            </button>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border-4 border-gray-950 px-4 py-3 font-semibold bg-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "All Categories" : cat}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold text-lg">
            Loading products...
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="border-4 border-gray-950 bg-white p-6 hover:bg-green-50 transition-all"
              >
                <div className="w-full h-48 bg-gray-100 border-4 border-gray-950 overflow-hidden mb-4">
                  {product.image && product.image.length > 0 ? (
                    <img
                      src={product.image[0]}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl font-bold">
                      PRODUCT
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <h3 className="font-extrabold text-xl text-gray-800 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 font-semibold mb-2 line-clamp-2">
                    {product.discription}
                  </p>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-2xl font-extrabold text-green-600">
                      ${product.price}
                    </span>
                    <span className="bg-green-200 border-2 border-gray-950 px-2 py-1 text-sm font-bold">
                      {product.category}
                    </span>
                  </div>
                  {product.weight > 0 && (
                    <p className="text-gray-600 font-bold">
                      Weight: {product.weight} kg
                    </p>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/product/update/${product._id}`)}
                    className="flex-1 border-4 border-gray-950 bg-blue-300 px-3 py-2 font-extrabold text-sm hover:bg-blue-400 transition-all hover:-translate-y-1"
                  >
                    EDIT
                  </button>
                  <button
                    onClick={() => navigate(`/product/single/${product._id}`)}
                    className="flex-1 border-4 border-gray-950 bg-green-300 px-3 py-2 font-extrabold text-sm hover:bg-green-400 transition-all hover:-translate-y-1"
                  >
                    VIEW
                  </button>
                  <button
                    onClick={() => handleRemove(product._id)}
                    className="flex-1 border-4 border-gray-950 bg-red-300 px-3 py-2 font-extrabold text-sm hover:bg-red-400 transition-all hover:-translate-y-1"
                  >
                    REMOVE
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border-4 border-gray-950 bg-white p-12 text-center">
            <div className="text-6xl mb-4 font-bold">PRODUCTS</div>
            <div className="text-gray-600 text-xl font-bold mb-6">
              {filter === "all"
                ? "No products found."
                : `No products found in ${filter} category.`}
            </div>
            <Link
              to="/add-product"
              className="bg-green-300 border-4 border-gray-950 px-8 py-4 font-extrabold text-lg hover:bg-green-400 transition-all inline-block"
            >
              ADD FIRST PRODUCT
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProducts;
