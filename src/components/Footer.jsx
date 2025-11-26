import { NavLink } from "react-router-dom";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
import logo from "../assets/farmerfriendlogo.png";

const Footer = () => {
  return (
    <footer className="bg-green-500 border-4 border-gray-900 mt-3 font-extrabold">
      <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">
        {/* Logo + About */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <img
            src={logo}
            alt="FarmerFriend Logo"
            className="h-20 w-20 object-contain border-4 border-gray-900 bg-white p-1"
            onError={(e) => (e.target.style.display = "none")}
          />
          <h2 className="mt-3 text-2xl text-gray-900">FarmerFriend</h2>
          <p className="text-gray-800 mt-2 font-semibold">
            A social platform connecting farmers, sharing knowledge, videos,
            news, and building a better farming community.
          </p>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left">
          <h3 className="text-xl text-gray-900 mb-3 underline">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <NavLink to="/" className="hover:text-white">
                MARKET PLACE
              </NavLink>
            </li>
            <li>
              <NavLink to="/feed" className="hover:text-white">
                Feed
              </NavLink>
            </li>
            <li>
              <NavLink to="/video" className="hover:text-white">
                Videos
              </NavLink>
            </li>
            <li>
              <NavLink to="/news" className="hover:text-white">
                News
              </NavLink>
            </li>
            <li>
              <NavLink to="/people" className="hover:text-white">
                People
              </NavLink>
            </li>
            <li>
              <NavLink to="/post" className="hover:text-white">
                Post
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile" className="hover:text-white">
                Profile
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="text-center md:text-left">
          <h3 className="text-xl text-gray-900 mb-3 underline">Follow Us</h3>
          <div className="flex justify-center md:justify-start space-x-4 text-3xl">
            <a href="#">
              <FaFacebook className="hover:text-white" />
            </a>
            <a href="#">
              <FaInstagram className="hover:text-white" />
            </a>
            <a href="#">
              <FaYoutube className="hover:text-white" />
            </a>
            <a href="#">
              <FaTwitter className="hover:text-white" />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-green-600 border-t-4 border-gray-900 py-4 text-center text-gray-900">
        © {new Date().getFullYear()} FarmerFriend. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
