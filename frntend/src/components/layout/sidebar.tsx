import React from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Video,
  Brain,
  Shield,
  User,
  Users,
  BarChart3,
  MessageCircle,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useAppStore } from "../../store/appStore";
import logo from "../../../public/Logotipo.Preferente.png";

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { sidebarOpen, toggleSidebar } = useAppStore();

  const getNavItems = () => {
    const baseItems = [
      { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
      { icon: FileText, label: "Documentos", path: "/documents" },
      { icon: Video, label: "Videoconferencias", path: "/video-calls" },
      { icon: Brain, label: "Servicios IA", path: "/ai-services" },
      { icon: Shield, label: "Blockchain", path: "/blockchain" },
    ];

    if (user?.role === "advisor") {
      baseItems.push({
        icon: MessageCircle,
        label: "Asesorías",
        path: "/consultations",
      });
    }

    if (user?.role === "admin") {
      baseItems.push(
        { icon: Users, label: "Usuarios", path: "/admin/users" },
        { icon: BarChart3, label: "Reportes", path: "/admin/reports" }
      );
    }

    baseItems.push(
      { icon: User, label: "Mi Perfil", path: "/profile" },
      { icon: Settings, label: "Configuración", path: "/settings" }
    );

    return baseItems;
  };

  const navItems = getNavItems();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{
          x: sidebarOpen ? 0 : -320,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl lg:relative lg:translate-x-0"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center">
              <div className="h-12 w-12 flex items-center justify-center">
                <img
                  src={logo}
                  alt="logo"
                  className="max-h-28 max-w-20 object-contain ml-10"
                  style={{ aspectRatio: "1 / 1" }}
                />
              </div>
            </div>
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* User Info */}
          <div className="p-6 bg-gradient-to-r from-primary-50 to-accent-50 border-b">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                {user?.name
                  ?.split(" ")
                  .map((n) => n[0])
                  .join("") || "U"}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{user?.name}</p>
                <p className="text-sm text-gray-600 capitalize">
                  {user?.role === "admin"
                    ? "Administrador"
                    : user?.role === "advisor"
                    ? "Asesor Legal"
                    : "Usuario"}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? "bg-primary-100 text-primary-700 border-r-4 border-primary-500"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <item.icon
                      className={`h-5 w-5 mr-3 ${
                        isActive ? "text-primary-600" : "text-gray-400"
                      }`}
                    />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="h-5 w-5 mr-3" />
              <span className="font-medium">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
