import React from "react";
import { motion } from "framer-motion";
import {
  FileCheck,
  Video,
  MessageCircle,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  Star,
  Calendar,
  Phone,
  Mail,
  TrendingUp,
} from "lucide-react";
import { useAppStore } from "../../store/appStore";

const AdvisorDashboard: React.FC = () => {
  const { documents, videoCalls, addNotification } = useAppStore();

  const stats = [
    {
      title: "Documentos Revisados",
      value: 47,
      icon: FileCheck,
      color: "text-green-600",
      bg: "bg-green-50",
      change: "+12%",
    },
    {
      title: "Consultas Activas",
      value: 8,
      icon: MessageCircle,
      color: "text-blue-600",
      bg: "bg-blue-50",
      change: "+5%",
    },
    {
      title: "Videollamadas Hoy",
      value: 3,
      icon: Video,
      color: "text-purple-600",
      bg: "bg-purple-50",
      change: "0%",
    },
    {
      title: "Calificación",
      value: "4.9",
      icon: Star,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      change: "+0.1",
    },
  ];

  const pendingReviews = [
    {
      id: "1",
      title: "Contrato de Arrendamiento",
      client: "María González",
      priority: "high",
      submitted: "2 horas",
      type: "Revisión",
    },
    {
      id: "2",
      title: "Acuerdo de Confidencialidad",
      client: "Carlos Ruiz",
      priority: "medium",
      submitted: "4 horas",
      type: "Validación",
    },
    {
      id: "3",
      title: "Contrato Laboral",
      client: "Ana Martín",
      priority: "low",
      submitted: "1 día",
      type: "Consulta",
    },
  ];

  const upcomingConsultations = [
    {
      id: "1",
      time: "10:00",
      client: "Roberto Silva",
      type: "Videollamada",
      topic: "Revisión de contrato comercial",
    },
    {
      id: "2",
      time: "14:30",
      client: "Laura Pérez",
      type: "Chat",
      topic: "Consulta sobre propiedad intelectual",
    },
    {
      id: "3",
      time: "16:00",
      client: "Miguel Torres",
      type: "Videollamada",
      topic: "Firma de documentos",
    },
  ];

  const recentActivity = [
    {
      action: "Documento aprobado",
      client: "María González",
      time: "15 min",
      status: "success",
    },
    {
      action: "Nueva consulta recibida",
      client: "Carlos Ruiz",
      time: "1 hora",
      status: "info",
    },
    {
      action: "Videollamada completada",
      client: "Ana Martín",
      time: "2 horas",
      status: "success",
    },
    {
      action: "Documento en revisión",
      client: "Roberto Silva",
      time: "3 horas",
      status: "warning",
    },
  ];

  const handleApproveDocument = (docId: string) => {
    addNotification({
      title: "Documento aprobado",
      message: "El documento ha sido aprobado y enviado al cliente",
      type: "success",
      timestamp: new Date(),
      read: false,
    });
  };

  const handleStartConsultation = (consultationId: string) => {
    addNotification({
      title: "Consulta iniciada",
      message: "Conectando con el cliente...",
      type: "info",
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
            Panel de Asesor
          </h1>
          <p className="text-gray-600 mt-1 text-xl">
            Gestiona consultas, revisa documentos y brinda asesoría profesional
          </p>
        </div>
        <div className="flex space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary flex items-center"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Mi Agenda
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary flex items-center"
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            Nueva Consulta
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
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-600 font-medium">
                  {stat.change}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Pending Reviews */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Documentos Pendientes
            </h3>
            <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
              {pendingReviews.length} pendientes
            </span>
          </div>

          <div className="space-y-4">
            {pendingReviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center flex-1">
                  <div
                    className={`p-2 rounded-lg mr-4 ${
                      review.priority === "high"
                        ? "bg-red-100"
                        : review.priority === "medium"
                        ? "bg-yellow-100"
                        : "bg-green-100"
                    }`}
                  >
                    <FileCheck
                      className={`h-5 w-5 ${
                        review.priority === "high"
                          ? "text-red-600"
                          : review.priority === "medium"
                          ? "text-yellow-600"
                          : "text-green-600"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900">
                        {review.title}
                      </h4>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          review.priority === "high"
                            ? "bg-red-100 text-red-800"
                            : review.priority === "medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {review.priority === "high"
                          ? "Urgente"
                          : review.priority === "medium"
                          ? "Medio"
                          : "Bajo"}
                      </span>
                    </div>
                    <div className="flex items-center mt-1 text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-1" />
                      <span className="mr-4">{review.client}</span>
                      <Clock className="h-4 w-4 mr-1" />
                      <span className="mr-4">hace {review.submitted}</span>
                      <span className="text-blue-600">{review.type}</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button
                    className="btn-secondary text-sm py-2 px-3"
                    onClick={() => handleApproveDocument(review.id)}
                  >
                    Revisar
                  </button>
                  <button
                    className="btn-primary text-sm py-2 px-3"
                    onClick={() => handleApproveDocument(review.id)}
                  >
                    Aprobar
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Agenda de Hoy
            </h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            {upcomingConsultations.map((consultation, index) => (
              <motion.div
                key={consultation.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => handleStartConsultation(consultation.id)}
              >
                <div className="flex-shrink-0 w-16 text-center">
                  <p className="text-lg font-semibold text-primary-600">
                    {consultation.time}
                  </p>
                </div>
                <div className="flex-1 ml-3">
                  <div className="flex items-center mb-1">
                    {consultation.type === "Videollamada" ? (
                      <Video className="h-4 w-4 text-blue-500 mr-2" />
                    ) : (
                      <MessageCircle className="h-4 w-4 text-green-500 mr-2" />
                    )}
                    <span className="font-medium text-gray-900">
                      {consultation.client}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{consultation.topic}</p>
                  <span className="inline-block mt-1 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {consultation.type}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">
            Actividad Reciente
          </h3>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            Ver todo
          </button>
        </div>

        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center">
                <div
                  className={`w-2 h-2 rounded-full mr-3 ${
                    activity.status === "success"
                      ? "bg-green-500"
                      : activity.status === "warning"
                      ? "bg-yellow-500"
                      : "bg-blue-500"
                  }`}
                />
                <div>
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.client}</p>
                </div>
              </div>
              <span className="text-sm text-gray-400">
                hace {activity.time}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <div className="flex items-start">
            <div className="p-3 bg-blue-100 rounded-lg mr-4">
              <Video className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Iniciar Consulta Inmediata
              </h3>
              <p className="text-gray-600 mb-4">
                Conéctate con clientes que necesitan asesoría urgente.
              </p>
              <button className="btn-primary">
                <Phone className="h-4 w-4 mr-2" />
                Disponible Ahora
              </button>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <div className="flex items-start">
            <div className="p-3 bg-green-100 rounded-lg mr-4">
              <Mail className="h-6 w-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Revisar Notificaciones
              </h3>
              <p className="text-gray-600 mb-4">
                Tienes 5 nuevas notificaciones de clientes.
              </p>
              <button className="btn-secondary">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Ver Notificaciones
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvisorDashboard;
