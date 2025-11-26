import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const People = () => {
  const { authFetch, user, setUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await authFetch("/user/all");
      const data = await res.json();
      if (data.success) setUsers(data.data || []);
    } catch (err) {
      console.error(err);
      setMessage("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async (targetId) => {
    try {
      const res = await authFetch(`/user/follow/${targetId}`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.success) {
        await loadUsers();
        // refresh current user profile
        const p = await authFetch("/user/profile");
        const pd = await p.json();
        if (pd.success) setUser(pd.data);
      } else {
        setMessage(data.message || "Could not follow");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error following user");
    }
  };

  const handleUnfollow = async (targetId) => {
    try {
      const res = await authFetch(`/user/unfollow/${targetId}`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.success) {
        await loadUsers();
        const p = await authFetch("/user/profile");
        const pd = await p.json();
        if (pd.success) setUser(pd.data);
      } else {
        setMessage(data.message || "Could not unfollow");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error unfollowing user");
    }
  };

  return (
    <div className="w-full min-h-screen bg-green-100 py-10 border-4 border-gray-950 mt-2">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold border-4 border-gray-950 px-6 py-3 bg-white text-center mb-8">
          <span className="text-red-600">PEOPLE</span>
        </h1>

        {message && (
          <div className="border-4 border-green-600 bg-green-100 px-4 py-3 text-green-700 font-bold mb-6 text-center">
            {message}
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <div className="text-xl font-bold text-gray-800">
            Connect with Farmers
          </div>
          <button
            onClick={loadUsers}
            className="bg-green-300 border-4 border-gray-950 px-6 py-3 font-extrabold hover:bg-green-400 transition-all"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="border-4 border-gray-950 bg-white p-8 text-center font-bold text-lg">
            Loading people...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((u) => {
              const isMe = user && user._id && u._id === user._id;
              const isFollowing =
                user &&
                user.following &&
                user.following.some(
                  (id) => id === u._id || id === u._id.toString()
                );
              return (
                <div
                  key={u._id}
                  className="border-4 border-gray-950 bg-white p-6 hover:bg-green-50 transition-all"
                >
                  <div className="text-center mb-4">
                    <div className="mb-4">
                      {u.profilepic ? (
                        <img
                          src={u.profilepic}
                          alt={u.name}
                          className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-gray-950"
                        />
                      ) : (
                        <div className="w-32 h-32 rounded-full mx-auto bg-green-100 flex items-center justify-center text-6xl border-4 border-gray-950 font-bold">
                          {":-|"}
                        </div>
                      )}
                    </div>
                    <h3 className="font-extrabold text-2xl text-gray-800 mb-2">
                      {u.name}
                    </h3>
                    <p className="text-gray-600 font-semibold text-lg min-h-12">
                      {u.bio || "No bio added yet"}
                    </p>
                  </div>

                  <div className="text-center mb-4 pt-4 border-t-4 border-gray-200">
                    <p className="text-2xl font-extrabold text-green-600">
                      {u.followers?.length || 0}
                    </p>
                    <p className="text-sm text-gray-600 font-bold">FOLLOWERS</p>
                  </div>

                  {isMe ? (
                    <Link
                      to="/profile"
                      className="w-full block text-center bg-blue-500 border-4 border-gray-950 text-white px-4 py-3 font-extrabold text-lg hover:bg-blue-600 transition-all"
                    >
                      View Profile
                    </Link>
                  ) : (
                    <button
                      onClick={() =>
                        isFollowing
                          ? handleUnfollow(u._id)
                          : handleFollow(u._id)
                      }
                      className={`w-full border-4 border-gray-950 px-4 py-3 font-extrabold text-lg transition-all hover:-translate-y-1 ${
                        isFollowing
                          ? "bg-gray-200 text-gray-800 hover:bg-gray-300"
                          : "bg-green-300 text-gray-800 hover:bg-green-400"
                      }`}
                    >
                      {isFollowing ? "✓ FOLLOWING" : "FOLLOW"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {!loading && users.length === 0 && (
          <div className="border-4 border-gray-950 bg-white p-12 text-center">
            <div className="text-6xl mb-4 font-bold">👥</div>
            <div className="text-gray-600 text-xl font-bold mb-6">
              No users found.
            </div>
            <button
              onClick={loadUsers}
              className="bg-green-300 border-4 border-gray-950 px-8 py-4 font-extrabold text-lg hover:bg-green-400 transition-all"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default People;
