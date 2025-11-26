import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/farmerfriendlogo.png";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Organized navigation links - removed duplicates and better grouping
  const mainNavLinks = [
    { path: "/", label: "MARKET PLACE" },
    { path: "/feed", label: "FEED" },
    { path: "/people", label: "PEOPLE" },
  ];

  const contentNavLinks = [
    { path: "/video", label: "VIDEOS" },
    { path: "/news", label: "NEWS" },
  ];

  const userNavLinks = [
    { path: "/post", label: "POST" },
    { path: "/profile", label: "PROFILE" },
    { path: "/cart", label: "CART" },
  ];

  return (
    <div className="bg-green-500 border-4 border-gray-950 font-extrabold">
      {/* Top Bar */}
      <div className="flex justify-between items-center p-4">
        {/* Logo */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 border-4 border-gray-950 transition-all hover:-translate-y-1 ${
              isActive
                ? "bg-green-300 shadow-md -translate-y-1"
                : "bg-white hover:bg-green-50"
            }`
          }
          onClick={() => setIsOpen(false)}
        >
          <img
            src={logo}
            alt="FarmerFriend Logo"
            className="h-14 w-14 object-contain border-2 border-gray-950"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-2">
          {/* Main Navigation */}
          <nav className="flex items-center space-x-2">
            {mainNavLinks.map((link) => (
              <NavLink key={link.path} to={link.path}>
                {({ isActive }) => (
                  <div
                    className={`px-4 py-2 border-4 border-gray-950 transition-all hover:-translate-y-1 ${
                      isActive
                        ? "bg-green-300 shadow-md -translate-y-1"
                        : "bg-white hover:bg-green-100"
                    }`}
                  >
                    {link.label}
                  </div>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Content Navigation */}
          <nav className="flex items-center space-x-2 border-l-4 border-gray-950 pl-2 ml-2">
            {contentNavLinks.map((link) => (
              <NavLink key={link.path} to={link.path}>
                {({ isActive }) => (
                  <div
                    className={`px-4 py-2 border-4 border-gray-950 transition-all hover:-translate-y-1 ${
                      isActive
                        ? "bg-green-300 shadow-md -translate-y-1"
                        : "bg-white hover:bg-green-100"
                    }`}
                  >
                    {link.label}
                  </div>
                )}
              </NavLink>
            ))}
          </nav>

          {/* User Navigation */}
          <nav className="flex items-center space-x-2 border-l-4 border-gray-950 pl-2 ml-2">
            {userNavLinks.map((link) => (
              <NavLink key={link.path} to={link.path}>
                {({ isActive }) => (
                  <div
                    className={`px-4 py-2 border-4 border-gray-950 transition-all hover:-translate-y-1 ${
                      isActive
                        ? "bg-green-300 shadow-md -translate-y-1"
                        : "bg-white hover:bg-green-100"
                    }`}
                  >
                    {link.label}
                  </div>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center space-x-2">
          {user ? (
            <>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                  setIsOpen(false);
                }}
                className="px-4 py-2 border-4 border-gray-950 bg-red-300 transition-all hover:bg-red-400 hover:-translate-y-1"
              >
                LOGOUT
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">
                {({ isActive }) => (
                  <button
                    className={`px-4 py-2 border-4 border-gray-950 transition-all hover:-translate-y-1 ${
                      isActive
                        ? "bg-green-300 shadow-md -translate-y-1"
                        : "bg-white hover:bg-green-200"
                    }`}
                  >
                    Log<span className="text-red-600">IN</span>
                  </button>
                )}
              </NavLink>

              <NavLink to="/signup">
                {({ isActive }) => (
                  <button
                    className={`px-4 py-2 border-4 border-gray-950 transition-all hover:-translate-y-1 ${
                      isActive
                        ? "bg-green-300 shadow-md -translate-y-1"
                        : "bg-white hover:bg-green-200"
                    }`}
                  >
                    Sign<span className="text-red-600">UP</span>
                  </button>
                )}
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden bg-white border-4 border-gray-950 p-3 transition-all hover:bg-green-200 hover:-translate-y-1"
          onClick={toggleMenu}
        >
          <div className="w-6 h-6 flex flex-col justify-center space-y-1">
            <div className="w-6 h-1 bg-black"></div>
            <div className="w-6 h-1 bg-black"></div>
            <div className="w-6 h-1 bg-black"></div>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-400 border-t-4 border-gray-950">
          {/* Main Navigation */}
          <div className="p-4 border-b-4 border-gray-950">
            <h3 className="text-lg font-bold mb-2 text-gray-800">NAVIGATION</h3>
            <div className="grid grid-cols-1 gap-2">
              {mainNavLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                >
                  {({ isActive }) => (
                    <div
                      className={`px-4 py-3 text-center border-4 border-gray-950 transition-all ${
                        isActive
                          ? "bg-green-300 shadow-md"
                          : "bg-white hover:bg-green-200"
                      }`}
                    >
                      {link.label}
                    </div>
                  )}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Content Navigation */}
          <div className="p-4 border-b-4 border-gray-950">
            <h3 className="text-lg font-bold mb-2 text-gray-800">CONTENT</h3>
            <div className="grid grid-cols-1 gap-2">
              {contentNavLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                >
                  {({ isActive }) => (
                    <div
                      className={`px-4 py-3 text-center border-4 border-gray-950 transition-all ${
                        isActive
                          ? "bg-green-300 shadow-md"
                          : "bg-white hover:bg-green-200"
                      }`}
                    >
                      {link.label}
                    </div>
                  )}
                </NavLink>
              ))}
            </div>
          </div>

          {/* User Navigation */}
          <div className="p-4 border-b-4 border-gray-950">
            <h3 className="text-lg font-bold mb-2 text-gray-800">ACCOUNT</h3>
            <div className="grid grid-cols-1 gap-2">
              {userNavLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                >
                  {({ isActive }) => (
                    <div
                      className={`px-4 py-3 text-center border-4 border-gray-950 transition-all ${
                        isActive
                          ? "bg-green-300 shadow-md"
                          : "bg-white hover:bg-green-200"
                      }`}
                    >
                      {link.label}
                    </div>
                  )}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Mobile Auth Buttons */}
          <div className="p-4">
            <h3 className="text-lg font-bold mb-2 text-gray-800">AUTH</h3>
            <div className="grid grid-cols-2 gap-2">
              {user ? (
                <>
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setIsOpen(false);
                    }}
                    className="px-4 py-3 border-4 border-gray-950 bg-white transition-all hover:bg-green-200"
                  >
                    👤 PROFILE
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      navigate("/");
                      setIsOpen(false);
                    }}
                    className="px-4 py-3 border-4 border-gray-950 bg-red-300 transition-all hover:bg-red-400"
                  >
                    LOGOUT
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="flex-1"
                    onClick={() => setIsOpen(false)}
                  >
                    {({ isActive }) => (
                      <button
                        className={`w-full px-4 py-3 border-4 border-gray-950 transition-all ${
                          isActive
                            ? "bg-green-300 shadow-md"
                            : "bg-white hover:bg-green-200"
                        }`}
                      >
                        Log<span className="text-red-600">IN</span>
                      </button>
                    )}
                  </NavLink>

                  <NavLink
                    to="/signup"
                    className="flex-1"
                    onClick={() => setIsOpen(false)}
                  >
                    {({ isActive }) => (
                      <button
                        className={`w-full px-4 py-3 border-4 border-gray-950 transition-all ${
                          isActive
                            ? "bg-green-300 shadow-md"
                            : "bg-white hover:bg-green-200"
                        }`}
                      >
                        Sign<span className="text-red-600">UP</span>
                      </button>
                    )}
                  </NavLink>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBar;
