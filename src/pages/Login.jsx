import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE || "http://localhost:3000"}${
          import.meta.env.VITE_API_PREFIX || "/api/loke"
        }/user/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const data = await res.json();
      if (data.success && data.token) {
        login(data.token, data.user);
        navigate("/feed");
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("An error occurred");
    }
  };

  return (
    <div className="w-full min-h-screen bg-green-100 flex flex-col items-center py-10 border-4 border-gray-950 mt-2">
      <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white">
        Log<span className="text-red-600">IN</span>
      </h1>

      <div className="mt-8 border-4 border-gray-950 bg-white p-8 shadow-lg flex flex-col items-center transition-all hover:-translate-y-2 w-full max-w-md">
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="w-full space-y-6">
          <div className="flex flex-col">
            <label className="text-lg font-bold text-gray-800 mb-2">
              Email
            </label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="text-lg font-bold text-gray-800 mb-2">
              Password
            </label>
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              type="password"
              className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 px-6 py-3 border-4 border-gray-950 bg-green-300 font-bold text-lg transition-all hover:bg-green-400 hover:-translate-y-1"
          >
            Log<span className="text-red-600">IN</span>
          </button>
        </form>

        <p className="mt-6 text-gray-700 font-semibold">
          Don't have an account?{" "}
          <Link to="/signup" className="text-red-600 font-bold hover:underline">
            SignUP
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
