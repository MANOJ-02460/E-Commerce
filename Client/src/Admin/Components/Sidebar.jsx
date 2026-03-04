import { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingCart,
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Settings,
  BarChart3,
  Tag,
  Image,
  FileText,
  HelpCircle,
  Bell,
  Search,
  Menu,
  X
} from "lucide-react";

const Sidebar = ({ onCollapse }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  // Handle responsive collapse
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Notify parent of collapse state
  useEffect(() => {
    onCollapse?.(isCollapsed);
  }, [isCollapsed, onCollapse]);

  const mainLinks = [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard, badge: null },
    { to: "/admin/categories", label: "Categories", icon: Layers, badge: null },
    { to: "/admin/subcategories", label: "SubCategories", icon: Layers, badge: null },
    { to: "/admin/products", label: "Products", icon: Package, badge: null },
    { to: "/admin/orders", label: "Orders", icon: ShoppingCart, badge: null },
    { to: "/admin/customers", label: "Customers", icon: Users, badge: null },
    { to: "/admin/reviews", label: "Review", icon: Users, badge: null },

  ];

  // const managementLinks = [
  //   { to: "/admin/analytics", label: "Analytics", icon: BarChart3, badge: null },
  //   { to: "/admin/discounts", label: "Discounts", icon: Tag, badge: null },
  //   { to: "/admin/media", label: "Media Library", icon: Image, badge: null },
  //   { to: "/admin/pages", label: "Pages", icon: FileText, badge: null },
  // ];

  // const systemLinks = [
  //   { to: "/admin/settings", label: "Settings", icon: Settings, badge: null },
  //   { to: "/admin/help", label: "Help Center", icon: HelpCircle, badge: null },
  // ];

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const NavItem = ({ to, label, icon: Icon, badge }) => {
    const isActive = location.pathname === to || location.pathname.startsWith(`${to}/`);
    const isHovered = hoveredItem === label;

    return (
      <NavLink
        to={to}end
        className={({ isActive }) => `
          group relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ease-out
          ${isActive 
            ? "bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-lg shadow-teal-500/25" 
            : "text-slate-400 hover:text-white hover:bg-white/5"
          }
          ${isCollapsed ? "justify-center" : ""}
        `}
        onMouseEnter={() => setHoveredItem(label)}
        onMouseLeave={() => setHoveredItem(null)}
      >
        {/* Active indicator bar */}
        {isActive && !isCollapsed && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-teal-400 rounded-r-full" />
        )}

        {/* Icon */}
        <div className={`
          relative flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200
          ${isActive ? "bg-white/10" : "bg-transparent group-hover:bg-white/5"}
        `}>
          <Icon size={20} className={`
            transition-all duration-200
            ${isActive ? "text-white" : "text-slate-400 group-hover:text-white"}
          `} />
          
          {/* Badge for collapsed state */}
          {badge && isCollapsed && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {badge > 99 ? "99+" : badge}
            </span>
          )}
        </div>

        {/* Label */}
        {!isCollapsed && (
          <div className="flex-1 flex items-center justify-between min-w-0">
            <span className={`
              font-medium text-sm truncate transition-all duration-200
              ${isActive ? "text-white" : "text-slate-300"}
            `}>
              {label}
            </span>
            
            {badge && (
              <span className={`
                ml-2 px-2 py-0.5 text-xs font-semibold rounded-full
                ${isActive 
                  ? "bg-white/20 text-white" 
                  : "bg-slate-700 text-slate-300"
                }
              `}>
                {badge}
              </span>
            )}
          </div>
        )}

        {/* Tooltip for collapsed state */}
        {isCollapsed && isHovered && (
          <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg whitespace-nowrap z-50 shadow-xl border border-slate-700">
            {label}
            {badge && <span className="ml-2 text-teal-400">({badge})</span>}
            <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-slate-800 rotate-45 border-l border-b border-slate-700" />
          </div>
        )}
      </NavLink>
    );
  };

  const SectionHeader = ({ title }) => {
    if (isCollapsed) return null;
    return (
      <div className="px-3 pt-6 pb-2">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {title}
        </span>
      </div>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 bg-slate-900 text-white rounded-lg flex items-center justify-center shadow-lg"
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
     <aside
  className={`
    fixed lg:relative top-0 left-0 h-screen bg-slate-900 text-white z-40
    transition-all duration-300
    ${isCollapsed ? "w-16" : "w-64"}
    ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
  `}
>


        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 pointer-events-none" />
        
        {/* Content */}
        <div className="relative h-full flex flex-col">
          
          {/* Header */}
          <div className={`
            flex items-center gap-3 p-4 border-b border-slate-800
            ${isCollapsed ? "justify-center" : "justify-between"}
          `}>
            <div className={`
              flex items-center gap-3 overflow-hidden transition-all duration-300
              ${isCollapsed ? "w-10" : "w-auto"}
            `}>
              {/* Logo */}
              <div className="relative flex-shrink-0 w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              
              {!isCollapsed && (
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-white text-lg leading-tight truncate">
                    Admin
                  </span>
                  <span className="text-xs text-slate-400 truncate">
                    The Fashion Spot
                  </span>
                </div>
              )}
            </div>

            {/* Collapse Toggle (Desktop only) */}
            <button
              onClick={toggleSidebar}
              className="hidden lg:flex w-8 h-8 items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
          </div>

          {/* Scrollable Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            
            {/* Main Navigation */}
            <div className="space-y-1">
              {mainLinks.map((link) => (
                <NavItem key={link.to} {...link} />
              ))}
            </div>

            {/* Management Section */}
            {/* <SectionHeader title="Management" />
            <div className="space-y-1">
              {managementLinks.map((link) => (
                <NavItem key={link.to} {...link} />
              ))}
            </div> */}

            {/* System Section */}
            {/* <SectionHeader title="System" />
            <div className="space-y-1">
              {systemLinks.map((link) => (
                <NavItem key={link.to} {...link} />
              ))}
            </div> */}
          </nav>

          {/* Bottom Section */}
          <div className="p-3 border-t border-slate-800 space-y-2">
            
            {/* User Preview (if not collapsed) */}
            {/* {!isCollapsed && (
              <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-800/50 mb-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold">
                  AD
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">Admin User</p>
                  <p className="text-xs text-slate-400 truncate">admin@fashionspot.com</p>
                </div>
              </div>
            )} */}

            {/* Logout */}
            <button
              onClick={handleLogout}
              className={`
                group flex items-center gap-3 w-full px-3 py-2.5 rounded-xl
                text-red-400 hover:text-red-300 hover:bg-red-500/10
                transition-all duration-200
                ${isCollapsed ? "justify-center" : ""}
              `}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg group-hover:bg-red-500/10 transition-colors">
                <LogOut size={20} />
              </div>
              
              {!isCollapsed && (
                <span className="font-medium text-sm">Sign Out</span>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Spacer for fixed sidebar on mobile */}
      {/* <div className={`
        flex-shrink-0 transition-all duration-300 hidden lg:block
        ${isCollapsed ? "w-20" : "w-72"}
      `} /> */}
    </>
  );
};

export default Sidebar;