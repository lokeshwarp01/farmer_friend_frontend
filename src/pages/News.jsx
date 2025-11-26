// src/components/News.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const News = () => {
  const { authFetch } = useAuth();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadNews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadNews = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch(
        "https://dialyn-backend.onrender.com/api/user/news"
      );
      const data = await res.json();

      if (data.news) {
        setNews(data.news || []);
      } else {
        setMessage("Failed to load news");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error loading news");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          NEWS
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

        <div className="flex justify-between items-center mb-6">
          <div className="text-xl font-bold text-gray-800">Latest News</div>
          <button
            onClick={loadNews}
            className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-extrabold hover:bg-green-400 transition-all hover:-translate-y-1"
          >
            REFRESH
          </button>
        </div>

        {loading ? (
          <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold text-lg">
            Loading news...
          </div>
        ) : news.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item, index) => (
              <Link
                key={item._id || index}
                to={`/news/${item._id}`}
                className="block h-full"
                aria-label={`Open news ${item.title}`}
              >
                <div className="border-4 border-gray-950 bg-white hover:bg-green-50 transition-all cursor-pointer h-full flex flex-col">
                  {/* Fixed height image container */}
                  <div className="w-full h-48 border-b-4 border-gray-950 overflow-hidden flex-shrink-0">
                    {item.image && item.image.url ? (
                      <img
                        src={item.image.url}
                        alt={item.title}
                        className="w-full h-full object-cover hover:scale-105 transition"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500 font-bold">
                          NO IMAGE
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Fixed height content container */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-3 flex-shrink-0">
                      <h3 className="font-extrabold text-xl text-gray-800 flex-1 mr-4 line-clamp-2 min-h-[3.5rem]">
                        {item.title}
                      </h3>
                      {item.createdAt && (
                        <span className="text-sm text-gray-500 font-bold whitespace-nowrap flex-shrink-0">
                          {formatDate(item.createdAt)}
                        </span>
                      )}
                    </div>

                    {item.topic && (
                      <span className="inline-block bg-green-200 border-2 border-gray-950 px-2 py-1 text-sm font-bold mb-3 flex-shrink-0">
                        {item.topic}
                      </span>
                    )}

                    <p className="text-gray-600 font-semibold line-clamp-4 flex-1">
                      {item.content}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border-4 border-gray-950 bg-white p-12 text-center">
            <div className="text-6xl mb-4 font-bold">NEWS</div>
            <div className="text-gray-600 text-xl font-bold mb-6">
              No news articles available at the moment.
            </div>
            <button
              onClick={loadNews}
              className="bg-green-300 border-4 border-gray-950 px-8 py-4 font-extrabold text-lg hover:bg-green-400 transition-all inline-block"
            >
              TRY AGAIN
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default News;
