import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Video,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
  Star,
  Phone,
  Mail,
  FileText,
  Plus,
  Filter,
  Search,
  Eye,
  MessageSquare,
  TypeIcon,
  Download,
} from "lucide-react";

const ConsultationsPage: React.FC = () => {
  const [selectedConsultation, setSelectedConsultation] = useState<
    string | null
  >(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const consultations = [
    {
      id: "cons_001",
      client: {
        name: "María González",
        email: "maria.gonzalez@email.com",
        avatar: "MG",
      },
      type: "video_call",
      status: "pending",
      priority: "high",
      subject: "Consulta sobre contrato de arrendamiento",
      description:
        "Necesito revisar las cláusulas de un contrato de arrendamiento comercial que recibí.",
      scheduledAt: "2024-01-16 10:00:00",
      duration: 45,
      documents: ["contrato_arrendamiento.pdf"],
      notes: "",
      rating: null,
    },
    {
      id: "cons_002",
      client: {
        name: "Carlos Rodríguez",
        email: "carlos.rodriguez@email.com",
        avatar: "CR",
      },
      type: "chat",
      status: "in_progress",
      priority: "medium",
      subject: "Pregunta sobre derecho laboral",
      description: "¿Cuáles son mis derechos como empleado en caso de despido?",
      scheduledAt: "2024-01-15 16:30:00",
      duration: 30,
      documents: [],
      notes:
        "Cliente muy preocupado por su situación laboral. Necesita asesoría urgente.",
      rating: null,
    },
    {
      id: "cons_003",
      client: {
        name: "Ana Martínez",
        email: "ana.martinez@email.com",
        avatar: "AM",
      },
      type: "video_call",
      status: "completed",
      priority: "low",
      subject: "Revisión de testamento",
      description: "Quiero actualizar mi testamento y necesito asesoría legal.",
      scheduledAt: "2024-01-14 14:00:00",
      duration: 60,
      documents: ["testamento_actual.pdf"],
      notes:
        "Cliente satisfecha con la consulta. Programar seguimiento en 2 semanas.",
      rating: 5,
    },
  ];

  const filteredConsultations = consultations.filter((consultation) => {
    if (filterStatus === "all") return true;
    return consultation.status === filterStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-yellow-600 bg-yellow-100";
      case "in_progress":
        return "text-blue-600 bg-blue-100";
      case "completed":
        return "text-green-600 bg-green-100";
      case "cancelled":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return Clock;
      case "in_progress":
        return MessageCircle;
      case "completed":
        return CheckCircle;
      case "cancelled":
        return AlertCircle;
      default:
        return Clock;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-100";
      case "medium":
        return "text-yellow-600 bg-yellow-100";
      case "low":
        return "text-green-600 bg-green-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getTypeIcon = (type: string) => {
    return type === "video_call" ? Video : MessageSquare;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-bold text-[#383B43] mb-4">
            Asesorías Legales
          </h1>
          <p className="text-gray-600 mt-1 text-xl">
            Gestiona las consultas y asesorías de tus clientes
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Nueva Consulta
        </motion.button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg mr-4">
              <MessageCircle className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Consultas</p>
              <p className="text-2xl font-bold text-gray-900">
                {consultations.length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg mr-4">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pendientes</p>
              <p className="text-2xl font-bold text-gray-900">
                {consultations.filter((c) => c.status === "pending").length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg mr-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Completadas</p>
              <p className="text-2xl font-bold text-gray-900">
                {consultations.filter((c) => c.status === "completed").length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg mr-4">
              <Star className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Calificación Promedio</p>
              <p className="text-2xl font-bold text-gray-900">4.8</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar consultas..."
            className="input-field pl-10"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">Todos los estados</option>
            <option value="pending">Pendientes</option>
            <option value="in_progress">En progreso</option>
            <option value="completed">Completadas</option>
            <option value="cancelled">Canceladas</option>
          </select>
        </div>
      </div>

      {/* Consultations List */}
      <div className="space-y-4">
        {filteredConsultations.map((consultation, index) => {
          const StatusIcon = getStatusIcon(consultation.status);
          const TypeIcon = getTypeIcon(consultation.type);
          const statusColor = getStatusColor(consultation.status);
          const priorityColor = getPriorityColor(consultation.priority);

          return (
            <motion.div
              key={consultation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="card hover:shadow-xl transition-all duration-200 cursor-pointer"
              onClick={() => setSelectedConsultation(consultation.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {/* Client Avatar */}
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {consultation.client.avatar}
                  </div>

                  {/* Consultation Details */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">
                        {consultation.client.name}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${priorityColor}`}
                        >
                          {consultation.priority.charAt(0).toUpperCase() +
                            consultation.priority.slice(1)}
                        </div>
                        <div
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}
                        >
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {consultation.status.charAt(0).toUpperCase() +
                            consultation.status.slice(1)}
                        </div>
                      </div>
                    </div>

                    <h4 className="font-medium text-gray-900 mb-1">
                      {consultation.subject}
                    </h4>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {consultation.description}
                    </p>

                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <TypeIcon className="h-4 w-4 mr-1" />
                        {consultation.type === "video_call"
                          ? "Videollamada"
                          : "Chat"}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(
                          consultation.scheduledAt
                        ).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {consultation.duration} min
                      </div>
                      {consultation.documents.length > 0 && (
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-1" />
                          {consultation.documents.length} documento(s)
                        </div>
                      )}
                    </div>

                    {consultation.notes && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700">
                          {consultation.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  {consultation.status === "pending" && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary text-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Implementar inicio de consulta
                      }}
                    >
                      Iniciar
                    </motion.button>
                  )}

                  {consultation.status === "in_progress" && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary text-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Implementar continuar consulta
                      }}
                    >
                      Continuar
                    </motion.button>
                  )}

                  {consultation.status === "completed" &&
                    consultation.rating && (
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < consultation.rating!
                                ? "text-yellow-400 fill-current"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    )}

                  <button
                    className="p-2 hover:bg-gray-100 rounded-lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedConsultation(consultation.id);
                    }}
                  >
                    <Eye className="h-5 w-5 text-gray-500" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredConsultations.length === 0 && (
        <div className="text-center py-12">
          <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No hay consultas disponibles
          </h3>
          <p className="text-gray-500 mb-4">
            {filterStatus === "all"
              ? "No tienes consultas asignadas aún"
              : "No hay consultas con el filtro seleccionado"}
          </p>
          {filterStatus === "all" && (
            <button className="btn-primary">
              <Plus className="h-5 w-5 mr-2" />
              Nueva Consulta
            </button>
          )}
        </div>
      )}

      {/* Consultation Detail Modal */}
      {selectedConsultation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            {(() => {
              const consultation = consultations.find(
                (c) => c.id === selectedConsultation
              );
              if (!consultation) return null;

              return (
                <>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                        {consultation.client.avatar}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {consultation.client.name}
                        </h3>
                        <p className="text-gray-600">
                          {consultation.client.email}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedConsultation(null)}
                      className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <Eye className="h-5 w-5 text-gray-500" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Asunto</h4>
                      <p className="text-gray-700">{consultation.subject}</p>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">
                        Descripción
                      </h4>
                      <p className="text-gray-700">
                        {consultation.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Tipo</h4>
                        <div className="flex items-center">
                          <TypeIcon className="h-4 w-4 mr-2 text-gray-600" />
                          {consultation.type === "video_call"
                            ? "Videollamada"
                            : "Chat"}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">
                          Duración
                        </h4>
                        <p className="text-gray-700">
                          {consultation.duration} minutos
                        </p>
                      </div>
                    </div>

                    {consultation.documents.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">
                          Documentos
                        </h4>
                        <div className="space-y-2">
                          {consultation.documents.map((doc, idx) => (
                            <div
                              key={idx}
                              className="flex items-center p-3 bg-gray-50 rounded-lg"
                            >
                              <FileText className="h-5 w-5 text-gray-600 mr-3" />
                              <span className="text-gray-700">{doc}</span>
                              <button className="ml-auto text-primary-600 hover:text-primary-700">
                                <Download className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {consultation.notes && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">
                          Notas
                        </h4>
                        <p className="text-gray-700 p-3 bg-gray-50 rounded-lg">
                          {consultation.notes}
                        </p>
                      </div>
                    )}

                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => setSelectedConsultation(null)}
                        className="btn-secondary"
                      >
                        Cerrar
                      </button>
                      <button className="btn-primary">
                        {consultation.status === "pending"
                          ? "Iniciar Consulta"
                          : "Ver Detalles"}
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ConsultationsPage;
