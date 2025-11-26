// src/components/ViewNews.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_BASE = "https://dialyn-backend.onrender.com/api/user/news";

const ViewNews = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth() || {}; // optional; used for Authorization header if present

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Missing article id.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;

    const loadArticle = async () => {
      setLoading(true);
      setError("");
      try {
        const headers = {};
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE}/${id}`, { headers, signal });
        if (res.status === 404) {
          setError("Article not found.");
          setArticle(null);
          return;
        }
        if (!res.ok) {
          const text = await res.text().catch(() => "");
          setError(
            `Failed to load article. ${res.status} ${res.statusText} ${text}`
          );
          setArticle(null);
          return;
        }

        const data = await res.json();
        // Assume API returns { success: true, data: { ... } } or { news: {...} }
        const payload = data.data || data.news || data.article || data;
        if (!payload) {
          setError("Malformed response from server.");
          setArticle(null);
        } else {
          // If API wraps the article in data or news, normalize:
          // If payload is an array, pick first
          const normalized = Array.isArray(payload) ? payload[0] : payload;
          setArticle(normalized);
        }
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("ViewNews load error:", err);
        setError("Error loading article. Check console for details.");
        setArticle(null);
      } finally {
        setLoading(false);
      }
    };

    loadArticle();

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, token]);

  const formatDate = (dateString) =>
    dateString
      ? new Date(dateString).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "";

  const handleBack = () => {
    // go back if possible, otherwise go to root /news
    if (window.history.length > 1) navigate(-1);
    else navigate("/news");
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
        <div className="max-w-4xl mx-auto px-4">
          <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold text-lg">
            Loading article...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleBack}
            className="bg-green-300 border-4 border-gray-950 px-4 py-2 font-bold hover:bg-green-400 transition-all"
          >
            ← Back
          </button>
          <Link
            to="/news"
            className="text-sm text-gray-700 underline hover:text-gray-900"
          >
            All news
          </Link>
        </div>

        {error ? (
          <div className="border-4 border-red-600 bg-red-100 text-red-700 px-6 py-8 font-bold text-center">
            {error}
          </div>
        ) : !article ? (
          <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold">
            No article data available.
          </div>
        ) : (
          <article className="border-4 border-gray-950 bg-white overflow-hidden">
            {article.image && article.image.url && (
              <div className="w-full h-72 md:h-96 overflow-hidden border-b-4 border-gray-950">
                <img
                  src={article.image.url}
                  alt={article.title || "Article image"}
                  className="w-full h-full object-cover transform transition-hover hover:scale-105"
                />
              </div>
            )}

            <div className="p-8">
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                {article.title}
              </h1>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  {article.topic && (
                    <span className="inline-block bg-green-200 border-2 border-gray-950 px-3 py-1 text-sm font-bold">
                      {article.topic}
                    </span>
                  )}
                  {article.author && (
                    <span className="text-sm text-gray-600 font-medium">
                      {article.author}
                    </span>
                  )}
                </div>

                {article.createdAt && (
                  <div className="text-sm text-gray-500 font-bold">
                    {formatDate(article.createdAt)}
                  </div>
                )}
              </div>

              <div className="prose max-w-none text-gray-800 mb-8">
                {/* If content contains HTML, render it. Ensure backend sanitizes HTML to avoid XSS. */}
                {typeof article.content === "string" &&
                /<\/?[a-z][\s\S]*>/i.test(article.content) ? (
                  <div dangerouslySetInnerHTML={{ __html: article.content }} />
                ) : (
                  <p className="whitespace-pre-line">{article.content}</p>
                )}
              </div>

              <div className="flex gap-4 items-center">
                {article.url && (
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-300 border-4 border-gray-950 px-4 py-2 font-bold hover:bg-green-400 transition-all"
                  >
                    Open External
                  </a>
                )}

                <button
                  onClick={() => {
                    // simple share using navigator.share if available
                    if (navigator.share) {
                      navigator
                        .share({
                          title: article.title,
                          text: article.content
                            ? article.content.slice(0, 120)
                            : "",
                          url: window.location.href,
                        })
                        .catch(() => {});
                    } else {
                      // fallback: copy URL
                      navigator.clipboard
                        .writeText(window.location.href)
                        .then(() => alert("Link copied to clipboard"))
                        .catch(() => alert("Could not copy link"));
                    }
                  }}
                  className="inline-block bg-white border-4 border-gray-950 px-4 py-2 font-bold hover:bg-gray-50 transition-all"
                >
                  Share
                </button>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
};

export default ViewNews;
