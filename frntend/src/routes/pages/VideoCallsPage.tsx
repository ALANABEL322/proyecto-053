import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Video,
  Plus,
  Calendar,
  Clock,
  Users,
  Play,
  Pause,
  Phone,
  PhoneOff,
  Settings,
  Download,
  Share,
  MoreVertical,
} from "lucide-react";
import { useAppStore } from "../../store/appStore";

const VideoCallsPage: React.FC = () => {
  const { videoCalls, scheduleVideoCall } = useAppStore();
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [activeCall, setActiveCall] = useState<string | null>(null);

  const upcomingCalls = videoCalls.filter(
    (call) =>
      new Date(call.scheduledAt) > new Date() && call.status === "scheduled"
  );

  const pastCalls = videoCalls.filter(
    (call) =>
      new Date(call.scheduledAt) <= new Date() || call.status === "completed"
  );

  const handleJoinCall = (callId: string) => {
    setActiveCall(callId);
  };

  const handleScheduleCall = () => {
    const newCall = {
      title: "Nueva Videoconferencia",
      description: "Reunión para revisión de documentos",
      scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      duration: 60,
      participants: ["Usuario 1", "Usuario 2"],
      type: "consultation" as const,
      status: "scheduled" as const,
    };
    scheduleVideoCall(newCall);
    setShowScheduleModal(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "text-blue-600 bg-blue-100";
      case "active":
        return "text-green-600 bg-green-100";
      case "completed":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "scheduled":
        return Calendar;
      case "active":
        return Play;
      case "completed":
        return Clock;
      default:
        return Clock;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-bold text-[#383B43] mb-4">
            Videoconferencias
          </h1>
          <p className="text-gray-600 mt-1 text-xl">
            Programa y gestiona tus reuniones legales en tiempo real
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowScheduleModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Programar Reunión
        </motion.button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg mr-4">
              <Video className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Reuniones</p>
              <p className="text-2xl font-bold text-gray-900">
                {videoCalls.length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg mr-4">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Programadas</p>
              <p className="text-2xl font-bold text-gray-900">
                {upcomingCalls.length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg mr-4">
              <Play className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">En Curso</p>
              <p className="text-2xl font-bold text-gray-900">
                {videoCalls.filter((call) => call.status === "active").length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-gray-100 rounded-lg mr-4">
              <Clock className="h-6 w-6 text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Completadas</p>
              <p className="text-2xl font-bold text-gray-900">
                {pastCalls.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Calls */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Próximas Reuniones
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {upcomingCalls.map((call, index) => {
            const StatusIcon = getStatusIcon(call.status);
            const statusColor = getStatusColor(call.status);

            return (
              <motion.div
                key={call.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="card hover:shadow-xl transition-all duration-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {call.title}
                    </h3>
                    <div
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}
                    >
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {call.status.charAt(0).toUpperCase() +
                        call.status.slice(1)}
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <MoreVertical className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                <p className="text-gray-600 text-sm mb-4">{call.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(call.scheduledAt).toLocaleDateString()} a las{" "}
                    {new Date(call.scheduledAt).toLocaleTimeString()}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    {call.duration} minutos
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    {call.participants.length} participantes
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleJoinCall(call.id)}
                      className="btn-primary flex items-center text-sm"
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Unirse
                    </motion.button>
                    <button className="btn-secondary flex items-center text-sm">
                      <Settings className="h-4 w-4 mr-1" />
                      Editar
                    </button>
                  </div>
                  <div className="flex space-x-1">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Share className="h-4 w-4 text-gray-500" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Download className="h-4 w-4 text-gray-500" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {upcomingCalls.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay reuniones programadas
            </h3>
            <p className="text-gray-500 mb-4">
              Programa tu primera videoconferencia para comenzar
            </p>
            <button
              onClick={() => setShowScheduleModal(true)}
              className="btn-primary"
            >
              <Plus className="h-5 w-5 mr-2" />
              Programar Reunión
            </button>
          </div>
        )}
      </div>

      {/* Past Calls */}
      {pastCalls.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Reuniones Anteriores
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pastCalls.map((call, index) => {
              const StatusIcon = getStatusIcon(call.status);
              const statusColor = getStatusColor(call.status);

              return (
                <motion.div
                  key={call.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="card opacity-75"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {call.title}
                      </h3>
                      <div
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}
                      >
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {call.status.charAt(0).toUpperCase() +
                          call.status.slice(1)}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(call.scheduledAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      {call.participants.length} participantes
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <button className="btn-secondary flex items-center text-sm">
                      <Download className="h-4 w-4 mr-1" />
                      Ver Grabación
                    </button>
                    <span className="text-xs text-gray-500">
                      {call.recordingUrl
                        ? "Grabación disponible"
                        : "Sin grabación"}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-md"
          >
            <h3 className="text-lg font-semibold mb-4">
              Programar Videoconferencia
            </h3>
            <p className="text-gray-600 mb-6">
              ¿Deseas programar una nueva videoconferencia?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowScheduleModal(false)}
                className="btn-secondary"
              >
                Cancelar
              </button>
              <button onClick={handleScheduleCall} className="btn-primary">
                Programar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default VideoCallsPage;
