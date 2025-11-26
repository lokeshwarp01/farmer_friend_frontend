import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authFetch, user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const loadPost = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await authFetch(`/post/${id}`);
      const data = await res.json();
      if (data.success && data.data) {
        setPost(data.data);
      } else {
        setError(data.message || "Post not found");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load post");
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    try {
      const res = await authFetch(`/post/${id}/like`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.success) {
        setPost(data.data);
      } else {
        setMessage(data.message || "Could not update like");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error updating like");
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    if (!newComment.trim()) {
      setMessage("Please enter a comment");
      return;
    }

    setSubmitting(true);
    setMessage("");
    try {
      const res = await authFetch(`/post/${id}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newComment }),
      });
      const data = await res.json();
      if (data.success) {
        setPost(data.data);
        setNewComment("");
        setMessage("Comment posted!");
      } else {
        setMessage(data.message || "Could not post comment");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error posting comment");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading)
    return (
      <div className="w-full min-h-screen bg-green-100 flex items-center justify-center border-4 border-gray-950 mt-2">
        <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold text-lg">
          Loading post...
        </div>
      </div>
    );

  if (error)
    return (
      <div className="w-full min-h-screen bg-green-100 flex flex-col items-center py-10 border-4 border-gray-950 mt-2">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white mb-8">
          Post <span className="text-red-600">DETAIL</span>
        </h1>
        <div className="border-4 border-red-600 bg-red-100 p-8 text-center">
          <p className="text-red-700 font-bold text-lg mb-4">{error}</p>
          <button
            onClick={() => navigate("/feed")}
            className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold text-lg hover:bg-green-400 transition-all"
          >
            Back to Feed
          </button>
        </div>
      </div>
    );

  if (!post)
    return (
      <div className="w-full min-h-screen bg-green-100 flex flex-col items-center py-10 border-4 border-gray-950 mt-2">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white mb-8">
          Post <span className="text-red-600">DETAIL</span>
        </h1>
        <div className="border-4 border-gray-950 bg-white p-8 text-center">
          <p className="text-gray-600 font-bold text-lg mb-4">Post not found</p>
          <button
            onClick={() => navigate("/feed")}
            className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold text-lg hover:bg-green-400 transition-all"
          >
            Back to Feed
          </button>
        </div>
      </div>
    );

  const isLiked =
    post.likes &&
    user &&
    post.likes.some((id) => id === user._id || id === user._id.toString());
  const likeCount = post.likes ? post.likes.length : 0;
  const commentCount = post.comments ? post.comments.length : 0;

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          Post <span className="text-red-600">DETAIL</span>
        </h1>

        {message && (
          <div
            className={`border-4 ${
              message.includes("Error")
                ? "border-red-600 bg-red-100 text-red-700"
                : "border-green-600 bg-green-100 text-green-700"
            } px-4 py-3 font-bold mb-6 text-center`}
          >
            {message}
          </div>
        )}

        {/* Post Header */}
        <div className="border-4 border-gray-950 bg-white p-6 mb-6">
          <div className="flex items-start gap-4 mb-4">
            <img
              src={post.author?.profilepic || "https://via.placeholder.com/60"}
              alt={post.author?.name}
              className="w-16 h-16 rounded-full object-cover border-4 border-gray-950"
            />
            <div className="flex-1">
              <h3 className="font-extrabold text-xl text-gray-800">
                {post.author?.name || "Unknown"}
              </h3>
              <p className="text-sm text-gray-500 font-bold">
                {new Date(post.createdAt).toLocaleDateString()} at{" "}
                {new Date(post.createdAt).toLocaleTimeString()}
              </p>
            </div>
          </div>

          {/* Post Content */}
          <p className="text-gray-700 font-semibold text-lg mb-6 leading-relaxed">
            {post.content}
          </p>

          {/* Media */}
          {post.media && post.media.length > 0 && (
            <div className="grid grid-cols-1 gap-4 mb-6">
              {post.media.map((m, idx) => (
                <div
                  key={idx}
                  className="w-full border-4 border-gray-950 overflow-hidden"
                >
                  {m.resource_type === "video" ? (
                    <video controls className="w-full h-auto max-h-96">
                      <source src={m.url} />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img
                      src={m.url}
                      alt={`Post media ${idx}`}
                      className="w-full h-auto max-h-96 object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Like & Comment Stats */}
          <div className="flex gap-6 text-lg font-bold text-gray-600 mb-4">
            <div>{likeCount} LIKES</div>
            <div>{commentCount} COMMENTS</div>
          </div>

          {/* Like Button */}
          <button
            onClick={handleLike}
            className={`w-full border-4 border-gray-950 py-3 font-extrabold text-lg transition-all hover:-translate-y-1 ${
              isLiked
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-green-300 text-gray-800 hover:bg-green-400"
            }`}
          >
            {isLiked ? "❤️ LIKED" : "🤍 LIKE"}
          </button>
        </div>

        {/* Comments Section */}
        <div className="border-4 border-gray-950 bg-white p-6">
          <h3 className="font-extrabold text-2xl text-gray-800 mb-6 text-center">
            COMMENTS ({commentCount})
          </h3>

          {/* Comment Input */}
          {user ? (
            <form onSubmit={handleComment} className="mb-8">
              <div className="flex gap-4 mb-4">
                <img
                  src={user.profilepic || "https://via.placeholder.com/50"}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover border-4 border-gray-950"
                />
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="flex-1 border-4 border-gray-950 px-4 py-3 font-semibold focus:outline-none focus:bg-green-50 resize-none"
                  rows={3}
                />
              </div>
              <button
                type="submit"
                disabled={submitting || !newComment.trim()}
                className="w-full border-4 border-gray-950 bg-green-300 py-3 font-extrabold text-lg hover:bg-green-400 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {submitting ? "POSTING..." : "💬 POST COMMENT"}
              </button>
            </form>
          ) : (
            <div className="border-4 border-gray-950 bg-yellow-100 p-6 text-center mb-6">
              <p className="text-gray-700 font-bold text-lg mb-4">
                Please log in to comment on this post.
              </p>
              <button
                onClick={() => navigate("/login")}
                className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-bold text-lg hover:bg-green-400 transition-all"
              >
                Log<span className="text-red-600">IN</span>
              </button>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {post.comments && post.comments.length > 0 ? (
              post.comments.map((comment, idx) => (
                <div
                  key={idx}
                  className="border-4 border-gray-200 bg-green-50 p-4"
                >
                  <div className="flex gap-4">
                    <img
                      src={
                        comment.author?.profilepic ||
                        "https://via.placeholder.com/45"
                      }
                      alt={comment.author?.name}
                      className="w-12 h-12 rounded-full object-cover border-4 border-gray-950"
                    />
                    <div className="flex-1">
                      <div className="font-extrabold text-lg text-gray-800">
                        {comment.author?.name || "Unknown"}
                      </div>
                      <p className="text-gray-700 font-semibold my-2">
                        {comment.text}
                      </p>
                      <p className="text-sm text-gray-500 font-bold">
                        {new Date(comment.createdAt).toLocaleDateString()} at{" "}
                        {new Date(comment.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="border-4 border-gray-950 bg-white p-8 text-center">
                <div className="text-6xl mb-4 font-bold">💬</div>
                <p className="text-gray-600 font-bold text-lg">
                  No comments yet. Be the first to comment!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Back to Feed Button */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate("/feed")}
            className="bg-gray-300 border-4 border-gray-950 px-8 py-4 font-extrabold text-lg hover:bg-gray-400 transition-all hover:-translate-y-1"
          >
            ← BACK TO FEED
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
