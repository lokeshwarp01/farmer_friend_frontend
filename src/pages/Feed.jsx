import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Feed = () => {
  const { authFetch, user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await authFetch("/post/all");
      const data = await res.json();
      if (data.success) setPosts(data.data || []);
    } catch (err) {
      console.error("Failed to load posts", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          Community <span className="text-red-600">FEED</span>
        </h1>

        <div className="flex items-center justify-between mb-6">
          <div className="text-xl font-bold text-gray-800">Latest Posts</div>
          <Link
            to="/post"
            className="bg-green-300 border-4 border-gray-950 px-4 py-2 font-bold hover:bg-green-400 transition-all"
          >
            Create Post
          </Link>
        </div>

        {user && (
          <div className="border-4 border-gray-950 bg-white p-6 mb-6">
            <div className="flex items-center gap-4">
              <img
                src={user.profilepic}
                alt={user.name}
                className="w-16 h-16 rounded-full object-cover border-4 border-gray-950"
              />
              <div className="flex-1">
                <p className="text-gray-700 font-bold text-lg">
                  Welcome back,{" "}
                  <span className="text-green-600">{user.name}</span>
                </p>
              </div>
              <Link
                to="/post"
                className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold hover:bg-green-400 transition-all"
              >
                Create Post
              </Link>
            </div>
          </div>
        )}

        {loading ? (
          <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold text-lg">
            Loading posts...
          </div>
        ) : posts.length === 0 ? (
          <div className="border-4 border-gray-950 bg-white p-8 text-center">
            <p className="text-gray-600 font-bold text-lg">No posts yet.</p>
            <Link
              to="/post"
              className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold hover:bg-green-400 transition-all inline-block mt-4"
            >
              Create First Post
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <Link
                key={post._id || post.id}
                to={`/post/${post._id || post.id}`}
                className="no-underline block"
              >
                <article className="border-4 border-gray-950 bg-white p-6 hover:bg-green-50 transition-all">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={post.author?.profilepic}
                      alt={post.author?.name}
                      className="w-14 h-14 rounded-full object-cover border-4 border-gray-950"
                    />
                    <div>
                      <div className="font-extrabold text-gray-800 text-xl">
                        {post.author?.name || "Unknown"}
                      </div>
                      <div className="text-sm text-gray-500 font-bold">
                        {new Date(post.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="text-gray-700 mb-4 whitespace-pre-wrap font-semibold text-lg">
                    {post.content}
                  </div>

                  {post.media && post.media.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {post.media.map((m, i) => (
                        <div
                          key={i}
                          className="overflow-hidden border-4 border-gray-950"
                        >
                          {m.resource_type &&
                          m.resource_type.startsWith("image") ? (
                            <img
                              src={m.url}
                              alt="post media"
                              className="w-full h-64 object-cover"
                            />
                          ) : (
                            <video
                              src={m.url}
                              controls
                              className="w-full h-64 object-cover"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;
