import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Marketplace = () => {
  const { authFetch, user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setLoading(true);
    authFetch("/product/list")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.data) setProducts(data.data);
        else if (Array.isArray(data)) setProducts(data);
      })
      .catch((err) => console.error("Failed to load products", err))
      .finally(() => setLoading(false));
  }, [authFetch]);

  const addToCart = async (productId, e) => {
    e.stopPropagation(); // Prevent navigation when clicking add to cart
    setMessage("");
    if (!user) {
      setMessage("Please login to add items to cart.");
      return;
    }
    try {
      const res = await authFetch("/user/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      const data = await res.json();
      if (data.success) setMessage("Added to cart!");
      else setMessage(data.message || "Could not add to cart");
    } catch (err) {
      console.error(err);
      setMessage("Error adding to cart");
    }
  };

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          Market<span className="text-red-600">PLACE</span>
        </h1>

        {message && (
          <div className="border-4 border-green-600 bg-green-100 px-4 py-3 text-green-700 font-bold mb-6 text-center">
            {message}
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <div className="text-xl font-bold text-gray-800">
            Available Products ({products.length})
          </div>
          <Link
            to="/cart"
            className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold hover:bg-green-400 transition-all"
          >
            View Cart
          </Link>
        </div>

        {loading ? (
          <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold text-lg">
            Loading products...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products && products.length ? (
              products.map((p) => (
                <Link
                  key={p._id}
                  to={`/product/single/${p._id}`}
                  className="block"
                >
                  <div className="border-4 border-gray-950 bg-white rounded-lg overflow-hidden hover:bg-green-50 transition-all cursor-pointer h-full flex flex-col">
                    {/* Product Image */}
                    <div className="w-full h-48 bg-gray-100 overflow-hidden border-b-4 border-gray-950 flex-shrink-0">
                      {p.image && p.image.length ? (
                        <img
                          src={p.image[0]}
                          alt={p.name}
                          className="w-full h-full object-cover hover:scale-105 transition"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl font-bold">
                          PRODUCT
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="p-6 flex flex-col flex-1">
                      {/* Product Name and Category */}
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-extrabold text-xl text-gray-800 flex-1 mr-2 line-clamp-2">
                          {p.name}
                        </h3>
                        {p.category && (
                          <span className="bg-green-200 border-2 border-gray-950 px-2 py-1 text-xs font-bold whitespace-nowrap flex-shrink-0">
                            {p.category}
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 font-semibold mb-4 line-clamp-3 flex-1">
                        {p.discription || "No description available"}
                      </p>

                      {/* Product Specifications */}
                      <div className="space-y-2 mb-4">
                        {p.weight > 0 && (
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600 font-bold">
                              Weight:
                            </span>
                            <span className="text-sm text-gray-800 font-semibold">
                              {p.weight} kg
                            </span>
                          </div>
                        )}

                        {p.date && (
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600 font-bold">
                              Added:
                            </span>
                            <span className="text-sm text-gray-800 font-semibold">
                              {new Date(p.date).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Price and Add to Cart */}
                      <div className="flex items-center justify-between mt-auto pt-4 border-t-2 border-gray-200">
                        <div className="text-2xl font-extrabold text-green-600">
                          ₹{p.price}
                        </div>
                        <button
                          onClick={(e) => addToCart(p._id, e)}
                          className="bg-green-300 border-4 border-gray-950 px-4 py-2 font-bold hover:bg-green-400 transition-all text-sm"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-full border-4 border-gray-950 bg-white p-12 text-center">
                <div className="text-6xl mb-4 font-bold">📦</div>
                <div className="text-gray-600 text-xl font-bold mb-6">
                  No products found.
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
        )}
      </div>
    </div>
  );
};

export default Marketplace;
