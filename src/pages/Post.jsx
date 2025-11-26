import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Post = () => {
  const { authFetch } = useAuth();
  const navigate = useNavigate();
  const [content, setContent] = useState("");
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = (e) => {
    setFiles(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!content.trim()) {
      setError("Please enter some content for your post");
      setLoading(false);
      return;
    }

    try {
      const fd = new FormData();
      fd.append("content", content);
      for (let i = 0; i < files.length; i++) {
        fd.append("media", files[i]);
      }

      const res = await authFetch("/post/create", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (data.success) {
        navigate("/feed");
      } else {
        setError(data.message || "Failed to create post");
      }
    } catch (err) {
      console.error(err);
      setError("Error creating post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-green-100 flex flex-col items-center py-10 border-4 border-gray-950 mt-2">
      <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white mb-8">
        Create <span className="text-red-600">POST</span>
      </h1>

      <div className="border-4 border-gray-950 bg-white p-8 shadow-lg flex flex-col items-center transition-all hover:-translate-y-2 w-full max-w-2xl">
        {error && (
          <div className="bg-red-100 border-4 border-red-600 text-red-700 px-4 py-3 rounded mb-6 w-full text-center font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full space-y-6">
          <div className="flex flex-col">
            <label className="text-lg font-extrabold text-gray-800 mb-3">
              Your Message
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="6"
              className="border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 transition-all resize-none"
              placeholder="Share your farming journey, tips, or news with the community..."
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="text-lg font-extrabold text-gray-800 mb-3">
              Media Upload (images/videos)
            </label>
            <div className="border-4 border-gray-950 bg-green-50 p-6 text-center hover:bg-green-100 transition-all">
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={handleFiles}
                className="w-full cursor-pointer font-semibold"
              />
              {files.length > 0 && (
                <p className="text-green-600 mt-3 font-extrabold text-lg">
                  {files.length} file(s) selected
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 px-6 py-4 border-4 border-gray-950 bg-green-300 font-extrabold text-xl transition-all hover:bg-green-400 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? "POSTING..." : "PUBLISH POST"}
          </button>
        </form>

        <button
          onClick={() => navigate("/feed")}
          className="w-full mt-4 px-6 py-3 border-4 border-gray-950 bg-gray-200 font-bold text-lg transition-all hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default Post;
