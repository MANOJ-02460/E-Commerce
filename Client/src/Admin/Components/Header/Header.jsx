import { useState, useEffect } from "react";
import { FaBell, FaChevronDown, FaSignOutAlt, FaCog, FaUser } from "react-icons/fa";

function Header({ title = "Dashboard", breadcrumbs = [] }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Create initials
  const initials =
    user?.username
      ?.split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase() || "U";

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token"); // if using JWT
    window.location.href = "/login";
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-4">
          {breadcrumbs.length > 0 ? (
            <nav className="flex items-center gap-2 text-sm">
              {breadcrumbs.map((crumb, index) => (
                <span key={index} className="flex items-center gap-2">
                  <span
                    className={
                      index === breadcrumbs.length - 1
                        ? "font-semibold text-slate-900"
                        : "text-slate-500 hover:text-slate-700 cursor-pointer"
                    }
                  >
                    {crumb}
                  </span>
                  {index < breadcrumbs.length - 1 && (
                    <span className="text-slate-300">/</span>
                  )}
                </span>
              ))}
            </nav>
          ) : (
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {title}
            </h1>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all">
            <FaBell size={18} />
            <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
              3
            </span>
          </button>

          <div className="h-6 w-px bg-slate-200 mx-1" />

          {/* USER MENU */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-100 transition-all group"
            >
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                {initials}
              </div>

              <div className="hidden sm:block text-left">
                <p className="text-sm font-semibold text-slate-900">
                  {user?.username || "User"}
                </p>
                <p className="text-xs text-slate-500">
                  {user?.role || "User"}
                </p>
              </div>

              <FaChevronDown
                size={12}
                className={`text-slate-400 transition-transform ${
                  showDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-50">
                
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">
                    {user?.username || "User"}
                  </p>
                  <p className="text-xs text-slate-500">
                    {user?.email || "user@email.com"}
                  </p>
                </div>

                {/* <div className="py-1">
                  <button className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3">
                    <FaUser size={14} className="text-slate-400" />
                    Profile
                  </button>

                  <button className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3">
                    <FaCog size={14} className="text-slate-400" />
                    Settings
                  </button>
                </div> */}

                <div className="border-t border-slate-100 py-1">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2.5 text-left text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-3"
                  >
                    <FaSignOutAlt size={14} />
                    Logout
                  </button>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
