import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SingleProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authFetch, user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await authFetch(`/product/single/${id}`);
      const data = await res.json();

      if (data.success && data.data) {
        setProduct(data.data);
      } else {
        setMessage(data.message || "Product not found");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error loading product");
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async () => {
    setMessage("");
    if (!user) {
      setMessage("Please login to add items to cart.");
      return;
    }

    setAddingToCart(true);
    try {
      const res = await authFetch("/user/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id, quantity: 1 }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage("Product added to cart successfully!");
      } else {
        setMessage(data.message || "Could not add to cart");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error adding to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-green-100 flex items-center justify-center border-4 border-gray-950 mt-2">
        <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold text-lg">
          Loading product...
        </div>
      </div>
    );
  }

  if (message && !product) {
    return (
      <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
            PRODUCT
          </h1>
          <div className="border-4 border-red-600 bg-red-100 p-8 text-center">
            <p className="text-red-700 font-bold text-lg mb-4">{message}</p>
            <button
              onClick={() => navigate("/")}
              className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold text-lg hover:bg-green-400 transition-all"
            >
              Back to Marketplace
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
            PRODUCT
          </h1>
          <div className="border-4 border-gray-950 bg-white p-8 text-center">
            <p className="text-gray-600 font-bold text-lg mb-4">
              Product not found
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold text-lg hover:bg-green-400 transition-all"
            >
              Back to Marketplace
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          PRODUCT DETAILS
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

        <div className="border-4 border-gray-950 bg-white p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Images */}
            <div>
              <div className="border-4 border-gray-950 mb-4">
                {product.image && product.image.length > 0 ? (
                  <img
                    src={product.image[0]}
                    alt={product.name}
                    className="w-full h-96 object-cover"
                  />
                ) : (
                  <div className="w-full h-96 flex items-center justify-center text-gray-400 text-4xl font-bold">
                    PRODUCT IMAGE
                  </div>
                )}
              </div>

              {product.image && product.image.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.image.slice(1).map((img, index) => (
                    <div key={index} className="border-4 border-gray-950">
                      <img
                        src={img}
                        alt={`${product.name} ${index + 2}`}
                        className="w-full h-24 object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
                  {product.name}
                </h1>
                {product.category && (
                  <span className="bg-green-200 border-2 border-gray-950 px-3 py-1 text-sm font-bold">
                    {product.category}
                  </span>
                )}
              </div>

              <div className="text-4xl font-extrabold text-green-600">
                ₹{product.price}
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-gray-800 mb-3">
                  Description
                </h2>
                <p className="text-gray-700 font-semibold text-lg leading-relaxed">
                  {product.discription ||
                    product.description ||
                    "No description available."}
                </p>
              </div>

              {product.weight > 0 && (
                <div>
                  <h2 className="text-xl font-extrabold text-gray-800 mb-2">
                    Weight
                  </h2>
                  <p className="text-gray-700 font-semibold text-lg">
                    {product.weight} kg
                  </p>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  onClick={addToCart}
                  disabled={addingToCart}
                  className="flex-1 border-4 border-gray-950 bg-green-300 px-6 py-4 font-extrabold text-lg hover:bg-green-400 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {addingToCart ? "ADDING..." : "ADD TO CART"}
                </button>
                <button
                  onClick={() => navigate("/")}
                  className="flex-1 border-4 border-gray-950 bg-gray-300 px-6 py-4 font-extrabold text-lg hover:bg-gray-400 transition-all hover:-translate-y-1"
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="border-4 border-gray-950 bg-white p-6 mt-8">
          <h2 className="text-2xl font-extrabold text-gray-800 mb-4 text-center">
            YOU MAY ALSO LIKE
          </h2>
          <div className="text-center">
            <Link
              to="/"
              className="bg-green-300 border-4 border-gray-950 px-8 py-4 font-extrabold text-lg hover:bg-green-400 transition-all inline-block"
            >
              BROWSE MORE PRODUCTS
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
