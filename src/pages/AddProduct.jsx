import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const { authFetch } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    discription: "",
    price: "",
    category: "",
    weight: "",
  });
  const [images, setImages] = useState({
    image1: null,
    image2: null,
    image3: null,
    image4: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleImageChange = (e) => {
    const { name, files } = e.target;
    setImages({ ...images, [name]: files[0] || null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!form.name || !form.price || !form.category) {
      setMessage("Please fill in all required fields");
      setLoading(false);
      return;
    }

    try {
      const fd = new FormData();

      // Append form data
      Object.keys(form).forEach((key) => {
        fd.append(key, form[key]);
      });

      // Append images
      Object.keys(images).forEach((key) => {
        if (images[key]) {
          fd.append(key, images[key]);
        }
      });

      const res = await authFetch("/product/add", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();

      if (data.success) {
        setMessage(data.message || "Product added successfully!");
        setForm({
          name: "",
          discription: "",
          price: "",
          category: "",
          weight: "",
        });
        setImages({
          image1: null,
          image2: null,
          image3: null,
          image4: null,
        });
        setTimeout(() => navigate("/my-products"), 2000);
      } else {
        setMessage(data.message || "Failed to add product");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error adding product");
    } finally {
      setLoading(false);
    }
  };

  const categories = [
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
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          ADD PRODUCT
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
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col">
              <label className="text-lg font-extrabold text-gray-800 mb-3">
                Product Name *
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all"
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-lg font-extrabold text-gray-800 mb-3">
                Description
              </label>
              <textarea
                name="discription"
                value={form.discription}
                onChange={handleChange}
                rows="4"
                className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all resize-none"
                placeholder="Describe your product..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="text-lg font-extrabold text-gray-800 mb-3">
                  Price *
                </label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-lg font-extrabold text-gray-800 mb-3">
                  Category *
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-lg font-extrabold text-gray-800 mb-3">
                Weight (kg)
              </label>
              <input
                type="number"
                name="weight"
                value={form.weight}
                onChange={handleChange}
                className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all"
                placeholder="0"
                step="0.1"
                min="0"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((num) => (
                <div key={num} className="flex flex-col">
                  <label className="text-lg font-extrabold text-gray-800 mb-3">
                    Image {num}
                  </label>
                  <input
                    type="file"
                    name={`image${num}`}
                    onChange={handleImageChange}
                    accept="image/*"
                    className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 border-4 border-gray-950 bg-green-300 px-6 py-4 font-extrabold text-lg hover:bg-green-400 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? "ADDING..." : "ADD PRODUCT"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/my-products")}
                className="flex-1 border-4 border-gray-950 bg-gray-300 px-6 py-4 font-extrabold text-lg hover:bg-gray-400 transition-all hover:-translate-y-1"
              >
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
