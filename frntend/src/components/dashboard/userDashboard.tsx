import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Video,
  MessageCircle,
  Shield,
  Brain,
  Languages,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  Calendar,
  User,
} from "lucide-react";
import { useAppStore } from "../../store/appStore";

const UserDashboard: React.FC = () => {
  const {
    documents,
    videoCalls,
    addDocument,
    scheduleVideoCall,
    addNotification,
  } = useAppStore();

  const stats = [
    {
      title: "Documentos Totales",
      value: documents.length,
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Videoconferencias",
      value: videoCalls.length,
      icon: Video,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Documentos Firmados",
      value: documents.filter((d) => d.status === "signed").length,
      icon: CheckCircle,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "En Revisión",
      value: documents.filter((d) => d.status === "review").length,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  const quickActions = [
    {
      title: "Crear Documento",
      description: "Nuevo documento legal con IA",
      icon: FileText,
      color: "bg-blue-500 hover:bg-blue-600",
      action: () => {
        addDocument({
          title: "Nuevo Documento",
          content: "",
          status: "draft",
          author: "Usuario Actual",
        });
        addNotification({
          title: "Documento creado",
          message: "Nuevo documento listo para editar",
          type: "success",
        });
      },
    },
    {
      title: "Programar Videollamada",
      description: "Agendar reunión legal",
      icon: Video,
      color: "bg-green-500 hover:bg-green-600",
      action: () => {
        scheduleVideoCall({
          title: "Nueva Consulta Legal",
          scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
          participants: ["Usuario Actual"],
          status: "scheduled",
        });
        addNotification({
          title: "Videollamada programada",
          message: "Consulta legal agendada para mañana",
          type: "success",
        });
      },
    },
    {
      title: "Análisis con IA",
      description: "Revisar documento con IA",
      icon: Brain,
      color: "bg-purple-500 hover:bg-purple-600",
      action: () => {
        addNotification({
          title: "Análisis iniciado",
          message: "La IA está revisando tu documento",
          type: "info",
        });
      },
    },
    {
      title: "Traducir Documento",
      description: "Traducción automática",
      icon: Languages,
      color: "bg-indigo-500 hover:bg-indigo-600",
      action: () => {
        addNotification({
          title: "Traducción en proceso",
          message: "Tu documento se está traduciendo",
          type: "info",
        });
      },
    },
    {
      title: "Solicitar Asesoría",
      description: "Chat con asesor legal",
      icon: MessageCircle,
      color: "bg-pink-500 hover:bg-pink-600",
      action: () => {
        addNotification({
          title: "Asesoría solicitada",
          message: "Un asesor se pondrá en contacto contigo",
          type: "info",
        });
      },
    },
    {
      title: "Firmar Documento",
      description: "Firma digital segura",
      icon: Shield,
      color: "bg-red-500 hover:bg-red-600",
      action: () => {
        addNotification({
          title: "Preparando firma",
          message: "Iniciando proceso de firma digital",
          type: "info",
        });
      },
    },
  ];

  const recentDocuments = documents.slice(0, 5);
  const upcomingCalls = videoCalls
    .filter((call) => call.status === "scheduled")
    .slice(0, 3);

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold text-[#383B43] mb-4">
            Panel de Usuario
          </h1>
          <p className="text-gray-600 mt-1 text-xl">
            Gestiona tus documentos legales y solicita asesoría profesional
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary flex items-center"
          onClick={quickActions[0].action}
        >
          <Plus className="h-5 w-5 mr-2" />
          Nuevo Documento
        </motion.button>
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
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bg} mr-4`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-gray-600">{stat.title}</p>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* Content Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Documents */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Documentos Recientes
            </h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              Ver todos
            </button>
          </div>

          {recentDocuments.length > 0 ? (
            <div className="space-y-4">
              {recentDocuments.map((doc, index) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">{doc.title}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(doc.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      doc.status === "signed"
                        ? "bg-green-100 text-green-800"
                        : doc.status === "approved"
                        ? "bg-blue-100 text-blue-800"
                        : doc.status === "review"
                        ? "bg-orange-100 text-orange-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {doc.status === "signed"
                      ? "Firmado"
                      : doc.status === "approved"
                      ? "Aprobado"
                      : doc.status === "review"
                      ? "En Revisión"
                      : "Borrador"}
                  </span>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No hay documentos aún</p>
              <button
                className="mt-2 text-primary-600 hover:text-primary-700 font-medium"
                onClick={quickActions[0].action}
              >
                Crear tu primer documento
              </button>
            </div>
          )}
        </div>

        {/* Upcoming Calls */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Próximas Videollamadas
            </h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              Ver todas
            </button>
          </div>

          {upcomingCalls.length > 0 ? (
            <div className="space-y-4">
              {upcomingCalls.map((call, index) => (
                <motion.div
                  key={call.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">{call.title}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(call.scheduledAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">
                      {call.participants.length} participantes
                    </span>
                    <Video className="h-4 w-4 text-primary-600" />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Video className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No hay videollamadas programadas</p>
              <button
                className="mt-2 text-primary-600 hover:text-primary-700 font-medium"
                onClick={quickActions[1].action}
              >
                Programar una consulta
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Help Section */}
      <div className="card bg-gradient-to-r from-primary-50 to-accent-50 border-primary-200">
        <div className="flex items-start">
          <div className="p-3 bg-primary-100 rounded-lg mr-4">
            <MessageCircle className="h-6 w-6 text-primary-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              ¿Necesitas ayuda con tus documentos legales?
            </h3>
            <p className="text-gray-600 mb-4">
              Nuestros asesores legales están disponibles 24/7 para ayudarte con
              cualquier consulta.
            </p>
            <div className="flex space-x-4">
              <button className="btn-primary" onClick={quickActions[4].action}>
                <MessageCircle className="h-4 w-4 mr-2" />
                Chat en Vivo
              </button>
              <button
                className="btn-secondary"
                onClick={quickActions[1].action}
              >
                <Video className="h-4 w-4 mr-2" />
                Videollamada
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
