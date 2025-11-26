import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user, authFetch, setUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState("");
  const [profilepic, setProfilepic] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) setBio(user.bio || "");
  }, [user]);

  const handleFile = (e) => {
    setProfilepic(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const fd = new FormData();
      fd.append("bio", bio);
      if (profilepic) fd.append("profilepic", profilepic);

      const res = await authFetch("/user/profile", { method: "PUT", body: fd });
      const data = await res.json();
      if (data.success) {
        setUser(data.data);
        setEditing(false);
        setMessage("Profile updated successfully!");
        setProfilepic(null);
      } else {
        setMessage(data.message || "Update failed");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="w-full min-h-screen bg-green-100 flex flex-col items-center py-10 border-4 border-gray-950 mt-2">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white mb-8">
          Your <span className="text-red-600">PROFILE</span>
        </h1>
        <div className="border-4 border-gray-950 bg-white p-8 text-center">
          <p className="text-gray-700 text-lg font-bold mb-4">
            You must be logged in to view your profile.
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

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          Your <span className="text-red-600">PROFILE</span>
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

        {/* Profile Header */}
        <div className="border-4 border-gray-950 bg-white p-8 mb-6">
          <div className="flex flex-col lg:flex-row items-start gap-8">
            <div className="flex flex-col items-center lg:items-start">
              <img
                src={user.profilepic}
                alt={user.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-950 mb-4"
              />
              <button
                onClick={() => setEditing(!editing)}
                className={`border-4 border-gray-950 px-6 py-3 font-extrabold transition-all hover:-translate-y-1 ${
                  editing
                    ? "bg-red-300 text-gray-800 hover:bg-red-400"
                    : "bg-green-300 text-gray-800 hover:bg-green-400"
                }`}
              >
                {editing ? "CANCEL" : "EDIT"}
              </button>
            </div>

            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl font-extrabold text-gray-800 mb-3">
                {user.name}
              </h1>
              <p className="text-xl font-semibold text-gray-600 mb-4">
                {user.email}
              </p>
              <p className="text-lg leading-relaxed font-semibold text-gray-700 mb-6 bg-green-50 p-4 border-4 border-gray-200">
                {user.bio || "No bio added yet. Tell us about yourself!"}
              </p>

              <div className="flex justify-center lg:justify-start gap-8 text-lg font-extrabold">
                <div className="text-center">
                  <div className="text-3xl text-green-600">
                    {user.followers?.length || 0}
                  </div>
                  <div className="text-sm text-gray-600">FOLLOWERS</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl text-green-600">
                    {user.following?.length || 0}
                  </div>
                  <div className="text-sm text-gray-600">FOLLOWING</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        {editing && (
          <form
            onSubmit={handleSubmit}
            className="border-4 border-gray-950 bg-white p-8 space-y-6"
          >
            <div className="flex flex-col">
              <label className="text-lg font-extrabold text-gray-800 mb-3">
                Your Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all resize-none"
                rows={5}
                placeholder="Tell us about yourself, your farm, or your farming experience..."
              />
            </div>

            <div className="flex flex-col">
              <label className="text-lg font-extrabold text-gray-800 mb-3">
                Profile Picture
              </label>
              <div className="border-4 border-gray-950 bg-green-50 p-6 text-center hover:bg-green-100 transition-all">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  className="w-full cursor-pointer font-semibold"
                />
                {profilepic && (
                  <p className="text-green-600 mt-3 font-extrabold text-lg">
                    Image selected - Ready to upload!
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 border-4 border-gray-950 bg-green-300 px-6 py-4 font-extrabold text-lg hover:bg-green-400 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? "SAVING..." : "SAVE CHANGES"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setProfilepic(null);
                  if (user) setBio(user.bio || "");
                }}
                className="flex-1 border-4 border-gray-950 bg-gray-300 px-6 py-4 font-extrabold text-lg hover:bg-gray-400 transition-all hover:-translate-y-1"
              >
                CANCEL
              </button>
            </div>
          </form>
        )}

        {/* Quick Actions */}
        {!editing && (
          <div className="space-y-6">
            {/* Social Actions */}
            <div className="border-4 border-gray-950 bg-white p-6">
              <h2 className="text-2xl font-extrabold text-gray-800 mb-4 text-center">
                Social Actions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link
                  to="/post"
                  className="border-4 border-gray-950 bg-green-300 px-4 py-3 font-extrabold text-center hover:bg-green-500 transition-all hover:-translate-y-1 block"
                >
                  Create Post
                </Link>
                <Link
                  to="/people"
                  className="border-4 border-gray-950 bg-green-300 px-4 py-3 font-extrabold text-center hover:bg-green-500 transition-all hover:-translate-y-1 block"
                >
                  Find People
                </Link>
                <Link
                  to="/feed"
                  className="border-4 border-gray-950 bg-green-300 px-4 py-3 font-extrabold text-center hover:bg-green-500 transition-all hover:-translate-y-1 block"
                >
                  View Feed
                </Link>
              </div>
            </div>

            {/* Product Management Actions */}
            <div className="border-4 border-gray-950 bg-white p-6">
              <h2 className="text-2xl font-extrabold text-gray-800 mb-4 text-center">
                Product Management
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  to="/add-product"
                  className="border-4 border-gray-950 bg-green-300 px-4 py-3 font-extrabold text-center hover:bg-green-500 transition-all hover:-translate-y-1 block"
                >
                  Add Product
                </Link>
                <Link
                  to="/my-products"
                  className="border-4 border-gray-950 bg-green-300 px-4 py-3 font-extrabold text-center hover:bg-green-500 transition-all hover:-translate-y-1 block"
                >
                  My Products
                </Link>
              </div>
            </div>

            {/* Marketplace Actions */}
            <div className="border-4 border-gray-950 bg-white p-6">
              <h2 className="text-2xl font-extrabold text-gray-800 mb-4 text-center">
                Marketplace
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  to="/"
                  className="border-4 border-gray-950 bg-green-300 px-4 py-3 font-extrabold text-center hover:bg-green-500 transition-all hover:-translate-y-1 block"
                >
                  Browse Products
                </Link>
                <Link
                  to="/cart"
                  className="border-4 border-gray-950 bg-green-300 px-4 py-3 font-extrabold text-center hover:bg-green-500 transition-all hover:-translate-y-1 block"
                >
                  View Cart
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
