import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { authFetch, user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (user) loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const loadCart = async () => {
    setLoading(true);
    try {
      const res = await authFetch("/user/cart");
      const data = await res.json();
      if (data.success && data.data) setItems(data.data);
      else if (Array.isArray(data)) setItems(data);
      else setItems([]);
    } catch (err) {
      console.error(err);
      setMessage("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    setUpdating(true);
    try {
      const res = await authFetch("/user/cart/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: newQuantity }),
      });
      const data = await res.json();
      if (data.success) {
        await loadCart(); // Reload cart to get updated data
        setMessage("Cart updated successfully!");
      } else {
        setMessage(data.message || "Failed to update cart");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error updating cart");
    } finally {
      setUpdating(false);
    }
  };

  const removeFromCart = async (productId) => {
    setUpdating(true);
    try {
      const res = await authFetch(`/user/cart/remove`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (data.success) {
        await loadCart(); // Reload cart to get updated data
        setMessage("Item removed from cart!");
      } else {
        setMessage(data.message || "Failed to remove item");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error removing item");
    } finally {
      setUpdating(false);
    }
  };

  if (!user) {
    return (
      <div className="w-full min-h-screen bg-green-100 flex flex-col items-center py-10 border-4 border-gray-950 mt-2">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white mb-8">
          Your <span className="text-red-600">CART</span>
        </h1>
        <div className="border-4 border-gray-950 bg-white p-8 text-center">
          <p className="text-gray-700 text-lg font-bold mb-4">
            Please log in to view your cart.
          </p>
          <Link
            to="/login"
            className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold text-lg hover:bg-green-400 transition-all inline-block"
          >
            Log<span className="text-red-600">IN</span>
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = items.reduce((sum, it) => {
    const product = it.product || it;
    const price = product?.price ?? product?.pricePerUnit ?? 0;
    const quantity = it.quantity ?? 1;
    return sum + price * quantity;
  }, 0);

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          Your <span className="text-red-600">CART</span>
        </h1>

        {message && (
          <div
            className={`border-4 ${
              message.includes("successfully") || message.includes("removed")
                ? "border-green-600 bg-green-100 text-green-700"
                : "border-red-600 bg-red-100 text-red-700"
            } px-4 py-3 font-bold mb-6 text-center`}
          >
            {message}
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold hover:bg-green-400 transition-all"
          >
            Continue Shopping
          </Link>
          <button
            onClick={loadCart}
            disabled={loading}
            className="bg-gray-300 border-4 border-gray-950 px-6 py-3 font-bold hover:bg-gray-400 transition-all disabled:opacity-50"
          >
            {loading ? "REFRESHING..." : "REFRESH CART"}
          </button>
        </div>

        {loading ? (
          <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold text-lg">
            Loading cart...
          </div>
        ) : items && items.length ? (
          <div className="space-y-6">
            <div className="space-y-4">
              {items.map((it, idx) => {
                const product = it.product || it;
                const quantity = it.quantity ?? 1;
                const price = product?.price ?? product?.pricePerUnit ?? 0;
                const productId = product?._id || product?.id;

                return (
                  <div
                    key={productId || idx}
                    className="border-4 border-gray-950 bg-white p-6 flex flex-col md:flex-row gap-6 items-center hover:bg-green-50 transition-all"
                  >
                    {/* Product Image */}
                    <div className="w-32 h-32 bg-gray-100 border-4 border-gray-950 overflow-hidden flex-shrink-0">
                      {product?.image && product.image.length ? (
                        <img
                          src={product.image[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-2xl font-bold">
                          PRODUCT
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="font-extrabold text-gray-800 text-2xl mb-2 truncate">
                        {product?.name || "Product"}
                      </div>
                      <div className="text-gray-600 font-semibold mb-4 line-clamp-2">
                        {product?.discription ||
                          product?.description ||
                          "No description"}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-gray-600 font-bold">
                          Quantity:
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(productId, quantity - 1)
                            }
                            disabled={updating || quantity <= 1}
                            className="w-8 h-8 border-4 border-gray-950 bg-red-300 font-extrabold hover:bg-red-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            -
                          </button>
                          <span className="w-12 text-center font-extrabold text-lg border-4 border-gray-950 bg-white py-1">
                            {quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(productId, quantity + 1)
                            }
                            disabled={updating}
                            className="w-8 h-8 border-4 border-gray-950 bg-green-300 font-extrabold hover:bg-green-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(productId)}
                        disabled={updating}
                        className="bg-red-300 border-4 border-gray-950 px-4 py-2 font-bold hover:bg-red-400 transition-all disabled:opacity-50"
                      >
                        {updating ? "REMOVING..." : "REMOVE"}
                      </button>
                    </div>

                    {/* Price Information */}
                    <div className="text-right flex-shrink-0">
                      <div className="text-2xl font-extrabold text-green-600 mb-2">
                        ₹{price}
                      </div>
                      <div className="text-xl font-extrabold text-gray-800 mb-4">
                        Subtotal: ₹{(price * quantity).toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-600 font-bold">
                        {quantity} × ₹{price}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="border-4 border-gray-950 bg-gradient-to-r from-green-200 to-blue-200 p-8">
              <div className="flex justify-between items-center mb-6">
                <div className="text-3xl font-extrabold text-gray-800">
                  Total:
                </div>
                <div className="text-4xl font-extrabold text-green-600">
                  ₹{totalPrice.toFixed(2)}
                </div>
              </div>
              <div className="text-center mb-4">
                <div className="text-gray-600 font-bold">
                  {items.length} item(s) in cart
                </div>
              </div>
              <button
                className="w-full bg-green-300 border-4 border-gray-950 py-4 font-extrabold text-xl hover:bg-green-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={updating || items.length === 0}
              >
                {updating ? "PROCESSING..." : "PROCEED TO CHECKOUT"}
              </button>
            </div>
          </div>
        ) : (
          <div className="border-4 border-gray-950 bg-white p-12 text-center">
            <div className="text-6xl mb-4 font-bold">🛒</div>
            <div className="text-gray-600 text-xl font-bold mb-6">
              Your cart is empty.
            </div>
            <Link
              to="/"
              className="bg-green-300 border-4 border-gray-950 px-8 py-4 font-extrabold text-lg hover:bg-green-400 transition-all inline-block"
            >
              Go to Marketplace
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
