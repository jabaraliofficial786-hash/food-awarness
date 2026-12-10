import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaLeaf, FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useChat } from "../context/ChatContext";
import NotificationBadge from "./NotificationBadge";

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition ${
    isActive ? "text-primary-600 bg-primary-50" : "text-gray-700 hover:text-primary-600"
  }`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const { unread } = useChat();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const dashboardPath =
    user?.role === "admin" ? "/admin/dashboard" : user?.role === "adviser" ? "/adviser/dashboard" : "/user/dashboard";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 text-primary-700 font-bold text-xl">
          <FaLeaf /> Food Awareness
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/foods" className={linkClass}>Foods</NavLink>
          <NavLink to="/food-safety" className={linkClass}>Food Safety</NavLink>
          <NavLink to="/nutrition-guide" className={linkClass}>Nutrition Guide</NavLink>
          <NavLink to="/label-reading" className={linkClass}>Label Reading</NavLink>
          <NavLink to="/food-waste" className={linkClass}>Food Waste</NavLink>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link to={dashboardPath} className="px-3 py-2 text-sm font-medium text-primary-700 inline-flex items-center">
                Dashboard
                <NotificationBadge count={unread.total} />
              </Link>
              <Link to="/profile" className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-sm font-medium text-primary-700">Login</Link>
              <Link to="/register" className="px-4 py-2 text-sm font-medium bg-primary-600 text-white rounded-md hover:bg-primary-700">
                Register
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden text-2xl text-primary-700" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-4 py-3 flex flex-col gap-1">
          <NavLink to="/" className={linkClass} end onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/foods" className={linkClass} onClick={() => setOpen(false)}>Foods</NavLink>
          <NavLink to="/food-safety" className={linkClass} onClick={() => setOpen(false)}>Food Safety</NavLink>
          <NavLink to="/nutrition-guide" className={linkClass} onClick={() => setOpen(false)}>Nutrition Guide</NavLink>
          <NavLink to="/label-reading" className={linkClass} onClick={() => setOpen(false)}>Label Reading</NavLink>
          <NavLink to="/food-waste" className={linkClass} onClick={() => setOpen(false)}>Food Waste</NavLink>
          <hr className="my-2" />
          {user ? (
            <>
              <Link to={dashboardPath} onClick={() => setOpen(false)} className="px-3 py-2 text-primary-700 font-medium">
                Dashboard<NotificationBadge count={unread.total} />
              </Link>
              <Link to="/profile" onClick={() => setOpen(false)} className="px-3 py-2 text-gray-700">Profile</Link>
              <button onClick={handleLogout} className="text-left px-3 py-2 text-gray-700">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2 text-primary-700 font-medium">Login</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="px-3 py-2 text-primary-700 font-medium">Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
