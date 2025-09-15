import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  FileText,
  Video,
  Brain,
  Shield,
  Download,
  Filter,
  Calendar,
  Eye,
  RefreshCw,
  Activity,
  DollarSign,
  Clock,
  CheckCircle,
} from "lucide-react";

const AdminReportsPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const metrics = {
    totalUsers: 1247,
    activeUsers: 892,
    newUsersThisMonth: 156,
    totalDocuments: 3456,
    documentsThisMonth: 234,
    totalVideoCalls: 789,
    videoCallsThisMonth: 67,
    aiProcessingCount: 1234,
    blockchainTransactions: 567,
    systemUptime: "99.9%",
    avgResponseTime: "1.2s",
  };

  const trends = [
    {
      metric: "Usuarios Registrados",
      current: 156,
      previous: 134,
      change: 16.4,
      trend: "up",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      metric: "Documentos Creados",
      current: 234,
      previous: 198,
      change: 18.2,
      trend: "up",
      icon: FileText,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      metric: "Videoconferencias",
      current: 67,
      previous: 72,
      change: -6.9,
      trend: "down",
      icon: Video,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      metric: "Procesos IA",
      current: 456,
      previous: 389,
      change: 17.2,
      trend: "up",
      icon: Brain,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
  ];

  const userActivity = [
    { date: "2024-01-15", users: 45, documents: 23, calls: 12 },
    { date: "2024-01-14", users: 52, documents: 31, calls: 18 },
    { date: "2024-01-13", users: 38, documents: 19, calls: 9 },
    { date: "2024-01-12", users: 61, documents: 28, calls: 15 },
    { date: "2024-01-11", users: 47, documents: 35, calls: 22 },
    { date: "2024-01-10", users: 55, documents: 42, calls: 19 },
    { date: "2024-01-09", users: 43, documents: 27, calls: 14 },
  ];

  const systemHealth = [
    {
      service: "Base de Datos",
      status: "healthy",
      uptime: "99.9%",
      responseTime: "45ms",
      lastCheck: "2024-01-15 17:30:25",
    },
    {
      service: "Servicios IA",
      status: "healthy",
      uptime: "99.7%",
      responseTime: "1.2s",
      lastCheck: "2024-01-15 17:30:25",
    },
    {
      service: "Blockchain",
      status: "warning",
      uptime: "98.5%",
      responseTime: "3.4s",
      lastCheck: "2024-01-15 17:30:25",
    },
    {
      service: "Videoconferencias",
      status: "healthy",
      uptime: "99.8%",
      responseTime: "890ms",
      lastCheck: "2024-01-15 17:30:25",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "text-green-600 bg-green-100";
      case "warning":
        return "text-yellow-600 bg-yellow-100";
      case "error":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
        return CheckCircle;
      case "warning":
        return Activity;
      case "error":
        return TrendingDown;
      default:
        return Activity;
    }
  };

  const handleGenerateReport = (reportType: string) => {
    setSelectedReport(reportType);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-bold text-[#383B43] mb-4">
            Reportes y Análisis
          </h1>
          <p className="text-gray-600 mt-1 text-xl">
            Monitorea el rendimiento y analiza el uso de la plataforma
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="7d">Últimos 7 días</option>
            <option value="30d">Últimos 30 días</option>
            <option value="90d">Últimos 90 días</option>
            <option value="1y">Último año</option>
          </select>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary flex items-center"
          >
            <RefreshCw className="h-5 w-5 mr-2" />
            Actualizar
          </motion.button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Usuarios</p>
              <p className="text-3xl font-bold text-gray-900">
                {metrics.totalUsers.toLocaleString()}
              </p>
              <p className="text-sm text-green-600">
                +{metrics.newUsersThisMonth} este mes
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Documentos</p>
              <p className="text-3xl font-bold text-gray-900">
                {metrics.totalDocuments.toLocaleString()}
              </p>
              <p className="text-sm text-green-600">
                +{metrics.documentsThisMonth} este mes
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Videoconferencias</p>
              <p className="text-3xl font-bold text-gray-900">
                {metrics.totalVideoCalls.toLocaleString()}
              </p>
              <p className="text-sm text-green-600">
                +{metrics.videoCallsThisMonth} este mes
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Video className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Uptime del Sistema</p>
              <p className="text-3xl font-bold text-gray-900">
                {metrics.systemUptime}
              </p>
              <p className="text-sm text-green-600">
                Tiempo promedio: {metrics.avgResponseTime}
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <Activity className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Trends */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Tendencias del Mes
          </h3>
          <div className="space-y-4">
            {trends.map((trend, index) => {
              const TrendIcon = trend.icon;
              const isPositive = trend.change > 0;

              return (
                <motion.div
                  key={trend.metric}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 ${trend.bg} rounded-lg`}>
                      <TrendIcon className={`h-5 w-5 ${trend.color}`} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {trend.metric}
                      </p>
                      <p className="text-sm text-gray-600">
                        {trend.current} este mes
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isPositive ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        isPositive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {isPositive ? "+" : ""}
                      {trend.change}%
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Actividad de Usuarios
          </h3>
          <div className="space-y-3">
            {userActivity.map((activity, index) => (
              <motion.div
                key={activity.date}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {new Date(activity.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600">
                    {activity.users} usuarios activos
                  </p>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 mr-1" />
                    {activity.documents}
                  </div>
                  <div className="flex items-center">
                    <Video className="h-4 w-4 mr-1" />
                    {activity.calls}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* System Health */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Estado del Sistema
          </h3>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            Ver Detalles
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {systemHealth.map((service, index) => {
            const StatusIcon = getStatusIcon(service.status);
            const statusColor = getStatusColor(service.status);

            return (
              <motion.div
                key={service.service}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">
                    {service.service}
                  </h4>
                  <div
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}
                  >
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {service.status.charAt(0).toUpperCase() +
                      service.status.slice(1)}
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Uptime:</span>
                    <span className="font-medium">{service.uptime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tiempo de respuesta:</span>
                    <span className="font-medium">{service.responseTime}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    Última verificación:{" "}
                    {new Date(service.lastCheck).toLocaleTimeString()}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Report Generation */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Generar Reportes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleGenerateReport("users")}
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-left"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">
                  Reporte de Usuarios
                </h4>
                <p className="text-sm text-gray-600">
                  Análisis detallado de usuarios y actividad
                </p>
              </div>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleGenerateReport("documents")}
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-left"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <FileText className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">
                  Reporte de Documentos
                </h4>
                <p className="text-sm text-gray-600">
                  Estadísticas de documentos y procesamiento
                </p>
              </div>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleGenerateReport("system")}
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-left"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Activity className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">
                  Reporte del Sistema
                </h4>
                <p className="text-sm text-gray-600">
                  Rendimiento y estado de servicios
                </p>
              </div>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Report Generation Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-md"
          >
            <h3 className="text-lg font-semibold mb-4">Generar Reporte</h3>
            <p className="text-gray-600 mb-6">
              ¿Deseas generar el reporte de {selectedReport}?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setSelectedReport(null)}
                className="btn-secondary"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  // Implementar descarga de reporte
                  setSelectedReport(null);
                }}
                className="btn-primary flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Generar y Descargar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminReportsPage;
