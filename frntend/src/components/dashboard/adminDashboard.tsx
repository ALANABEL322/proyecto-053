import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  FileText,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Activity,
  BarChart3,
  Settings,
  UserPlus,
  Database,
  Globe,
  Zap,
} from "lucide-react";
import { useAppStore } from "../../store/appStore";

const AdminDashboard: React.FC = () => {
  const { addNotification } = useAppStore();

  const stats = [
    {
      title: "Usuarios Totales",
      value: "2,847",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
      change: "+12%",
      changeType: "increase",
    },
    {
      title: "Documentos Procesados",
      value: "18,492",
      icon: FileText,
      color: "text-green-600",
      bg: "bg-green-50",
      change: "+8%",
      changeType: "increase",
    },
    {
      title: "Ingresos Mensuales",
      value: "$47,230",
      icon: DollarSign,
      color: "text-purple-600",
      bg: "bg-purple-50",
      change: "+15%",
      changeType: "increase",
    },
    {
      title: "Uptime del Sistema",
      value: "99.9%",
      icon: Activity,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      change: "+0.1%",
      changeType: "stable",
    },
  ];

  const systemMetrics = [
    { label: "CPU Usage", value: 45, color: "bg-blue-500" },
    { label: "Memory", value: 62, color: "bg-green-500" },
    { label: "Storage", value: 38, color: "bg-yellow-500" },
    { label: "Network", value: 71, color: "bg-purple-500" },
  ];

  const recentUsers = [
    {
      name: "María González",
      email: "maria@empresa.com",
      role: "Usuario",
      status: "Activo",
      joinDate: "2024-03-15",
    },
    {
      name: "Carlos Ruiz",
      email: "carlos@bufete.com",
      role: "Asesor",
      status: "Activo",
      joinDate: "2024-03-14",
    },
    {
      name: "Ana Martín",
      email: "ana@startup.com",
      role: "Usuario",
      status: "Pendiente",
      joinDate: "2024-03-14",
    },
    {
      name: "Roberto Silva",
      email: "roberto@legal.com",
      role: "Asesor",
      status: "Activo",
      joinDate: "2024-03-13",
    },
  ];

  const systemAlerts = [
    {
      type: "warning",
      message: "Alto uso de memoria en el servidor de IA",
      time: "5 min",
      severity: "medium",
    },
    {
      type: "info",
      message: "Actualización de seguridad disponible",
      time: "1 hora",
      severity: "low",
    },
    {
      type: "success",
      message: "Backup completado exitosamente",
      time: "2 horas",
      severity: "low",
    },
    {
      type: "error",
      message: "Fallo en el servicio de blockchain",
      time: "3 horas",
      severity: "high",
    },
  ];

  const quickActions = [
    {
      title: "Gestionar Usuarios",
      description: "Administrar cuentas y permisos",
      icon: Users,
      color: "bg-blue-500 hover:bg-blue-600",
      action: () => {
        addNotification({
          title: "Gestión de usuarios",
          message: "Abriendo panel de gestión de usuarios",
          type: "info",
          timestamp: new Date(),
          read: false,
        });
      },
    },
    {
      title: "Configurar Sistema",
      description: "Ajustes y configuración",
      icon: Settings,
      color: "bg-gray-500 hover:bg-gray-600",
      action: () => {
        addNotification({
          title: "Configuración",
          message: "Accediendo a configuración del sistema",
          type: "info",
          timestamp: new Date(),
          read: false,
        });
      },
    },
    {
      title: "Ver Reportes",
      description: "Análisis y métricas",
      icon: BarChart3,
      color: "bg-green-500 hover:bg-green-600",
      action: () => {
        addNotification({
          title: "Reportes",
          message: "Generando reportes del sistema",
          type: "info",
          timestamp: new Date(),
          read: false,
        });
      },
    },
    {
      title: "Seguridad",
      description: "Monitoreo y logs",
      icon: Shield,
      color: "bg-red-500 hover:bg-red-600",
      action: () => {
        addNotification({
          title: "Seguridad",
          message: "Revisando logs de seguridad",
          type: "info",
          timestamp: new Date(),
          read: false,
        });
      },
    },
  ];

  const handleResolveAlert = (index: number) => {
    addNotification({
      title: "Alerta resuelta",
      message: "La alerta ha sido marcada como resuelta",
      type: "success",
      timestamp: new Date(),
      read: false,
    });
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold text-[#383B43] mb-4">
            Panel de Administración
          </h1>
          <p className="text-gray-600 mt-1 text-xl">
            Supervisión completa de la plataforma y gestión de usuarios
          </p>
        </div>
        <div className="flex space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary flex items-center"
          >
            <BarChart3 className="h-5 w-5 mr-2" />
            Reportes
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary flex items-center"
          >
            <UserPlus className="h-5 w-5 mr-2" />
            Nuevo Usuario
          </motion.button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bg} mr-4`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                  <p className="text-gray-600">{stat.title}</p>
                </div>
              </div>
              <div className="flex items-center text-sm">
                <TrendingUp
                  className={`h-4 w-4 mr-1 ${
                    stat.changeType === "increase"
                      ? "text-green-500"
                      : "text-gray-400"
                  }`}
                />
                <span
                  className={`font-medium ${
                    stat.changeType === "increase"
                      ? "text-green-600"
                      : "text-gray-600"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Acciones Rápidas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={action.action}
              className={`card text-left hover:shadow-xl transition-all duration-300 ${action.color} text-white border-none`}
            >
              <action.icon className="h-8 w-8 mb-4" />
              <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
              <p className="text-white/80">{action.description}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* System Metrics */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Métricas del Sistema
            </h3>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            {systemMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center justify-between"
              >
                <span className="text-gray-700 font-medium">
                  {metric.label}
                </span>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.value}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className={`h-2 rounded-full ${metric.color}`}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-600 w-10">
                    {metric.value}%
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Users */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Usuarios Recientes
            </h3>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
              +{recentUsers.length} nuevos
            </span>
          </div>

          <div className="space-y-4">
            {recentUsers.map((user, index) => (
              <motion.div
                key={user.email}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === "Activo"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {user.status}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{user.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* System Alerts */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Alertas del Sistema
            </h3>
            <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
              {systemAlerts.filter((alert) => alert.severity === "high").length}{" "}
              críticas
            </span>
          </div>

          <div className="space-y-3">
            {systemAlerts.map((alert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-start">
                  <div
                    className={`p-1 rounded-full mr-3 ${
                      alert.type === "error"
                        ? "bg-red-100"
                        : alert.type === "warning"
                        ? "bg-yellow-100"
                        : alert.type === "success"
                        ? "bg-green-100"
                        : "bg-blue-100"
                    }`}
                  >
                    {alert.type === "error" ? (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    ) : alert.type === "warning" ? (
                      <Clock className="h-4 w-4 text-yellow-600" />
                    ) : alert.type === "success" ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <Database className="h-4 w-4 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {alert.message}
                    </p>
                    <p className="text-xs text-gray-500">hace {alert.time}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleResolveAlert(index)}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                >
                  Resolver
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="card bg-gradient-to-r from-primary-50 to-blue-50 border-primary-200">
          <div className="flex items-start">
            <div className="p-3 bg-primary-100 rounded-lg mr-4">
              <Globe className="h-6 w-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Estado Global de la Plataforma
              </h3>
              <p className="text-gray-600 mb-4">
                Todos los servicios funcionando correctamente. Última
                verificación: hace 2 minutos.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                  <span className="text-sm text-gray-600">API: Operativo</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                  <span className="text-sm text-gray-600">
                    Blockchain: Operativo
                  </span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                  <span className="text-sm text-gray-600">IA: Operativo</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <div className="flex items-start">
            <div className="p-3 bg-green-100 rounded-lg mr-4">
              <Zap className="h-6 w-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Rendimiento del Sistema
              </h3>
              <p className="text-gray-600 mb-4">
                Excelente rendimiento en todos los servicios. Tiempo de
                respuesta promedio: 120ms.
              </p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-green-600">99.9%</p>
                  <p className="text-xs text-gray-500">Uptime</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">120ms</p>
                  <p className="text-xs text-gray-500">Latencia</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-600">2.8k</p>
                  <p className="text-xs text-gray-500">Req/min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
