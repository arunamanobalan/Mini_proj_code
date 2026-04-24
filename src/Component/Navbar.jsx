import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import blogLogo from "../assets/blog.png";
import { useDispatch, useSelector } from "react-redux";
import { setSearch } from "../features/articleSlice";

const Navbar = () => {

  const [open, setOpen] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const search = useSelector((state) => state.articles.search);
  const { user, loginTime } = useSelector((state) => state.auth);




  return (
    <header className="sticky top-0 z-50 bg-stone-100 backdrop-blur-md border-b shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        {/* Logo */}
        <Link to="/app" className="md:text-3xl font-bold text-emerald-900 flex items-center gap-2">
          <img src={blogLogo} alt="BlogAI" className="w-12 h-12" />
          BlogAI
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-4">
          <Link className="nav-btn" to="/app">Home</Link>
          <Link className="nav-btn" to="/app/view">Articles</Link>
          <Link className="nav-btn" to="/app/write">Write</Link>
          <Link className="nav-btn" to="/app/drafts">Drafts</Link>
        </nav>

        {/* Search */}
        <div className="hidden md:block">
          <input
            type="text"
            placeholder="🔍 Search articles..."
            value={search  || ""}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            className="w-64 px-3 py-1.5 rounded-full bg-gray-100 focus:border focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        
        <div className="relative flex items-center gap-3">
        <div className="hidden md:block">
        <p className="md:text-sm sm:ml-20 text-gray-900">Login Time: <span className="md:text-sm text-gray-900"> {loginTime || "Not available"}</span></p>
        </div>
       
          {/* Profile */}
          <div
            onClick={() => setShowMenu(!showMenu)}
            className="w-10 h-10 cursor-pointer rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white flex items-center justify-center font-bold shadow-md"
          >
            {user?.username
              ? user.username.charAt(0).toUpperCase()
              : "G"}
          </div>

          {/* Dropdown */}
          {showMenu && (
            <div className="absolute top-12 right-0 w-48 bg-white shadow-lg rounded-xl p-3 z-50  flex items-center justify-center flex-col">
              <p className="text-sm text-gray-600">User Name:</p>
              <p className="text-xs text-gray-500 mb-2">
              {user?.username
              ? user.username
              : "Guest"}
              </p>

              <button
                onClick={() => {
                  localStorage.removeItem("loginTime");
                  localStorage.removeItem("user");
                  setShowMenu(false);
                  navigate("/");
                  
                }}
                className="text-white bg-rose-700 px-6 py-2 rounded-full hover:border hover:bg-white hover:text-rose-700 transition"
              >
                Logout
              </button>
            </div>
          )}

          

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 space-y-3 bg-white border-t">
          <Link onClick={() => setOpen(false)} className="block" to="/app">Home</Link>
          <Link onClick={() => setOpen(false)} className="block" to="/app/view">Articles</Link>
          <Link onClick={() => setOpen(false)} className="block" to="/app/write">Write</Link>

          <input
            type="text"
            placeholder="Search articles..."
            className="w-full mt-2 px-3 py-2 rounded-full bg-gray-100"
          />
        </div>
      )}
      
    </header>
  );
};

export default Navbar;