import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  UserPlus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Shield,
  UserCheck,
  User,
  Mail,
  Phone,
  Calendar,
  Eye,
  Ban,
  CheckCircle,
  AlertCircle,
  Crown,
} from "lucide-react";

const AdminUsersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const users = [
    {
      id: "user_001",
      name: "María González",
      email: "maria.gonzalez@email.com",
      role: "user",
      status: "active",
      createdAt: "2024-01-10",
      lastLogin: "2024-01-15 14:30:25",
      documentsCount: 12,
      consultationsCount: 3,
      avatar: "MG",
    },
    {
      id: "user_002",
      name: "Dr. Carlos Rodríguez",
      email: "carlos.rodriguez@lawfirm.com",
      role: "advisor",
      status: "active",
      createdAt: "2024-01-08",
      lastLogin: "2024-01-15 16:45:12",
      documentsCount: 45,
      consultationsCount: 28,
      avatar: "CR",
    },
    {
      id: "user_003",
      name: "Ana Martínez",
      email: "ana.martinez@email.com",
      role: "user",
      status: "pending",
      createdAt: "2024-01-12",
      lastLogin: null,
      documentsCount: 0,
      consultationsCount: 0,
      avatar: "AM",
    },
    {
      id: "user_004",
      name: "Lic. Roberto Silva",
      email: "roberto.silva@legalpro.com",
      role: "advisor",
      status: "active",
      createdAt: "2024-01-05",
      lastLogin: "2024-01-15 10:15:33",
      documentsCount: 67,
      consultationsCount: 42,
      avatar: "RS",
    },
    {
      id: "user_005",
      name: "Admin Sistema",
      email: "admin@legalchain.pro",
      role: "admin",
      status: "active",
      createdAt: "2024-01-01",
      lastLogin: "2024-01-15 17:20:45",
      documentsCount: 0,
      consultationsCount: 0,
      avatar: "AS",
    },
  ];

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || user.role === filterRole;
    const matchesStatus =
      filterStatus === "all" || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleConfig = (role: string) => {
    switch (role) {
      case "admin":
        return {
          color: "text-red-600",
          bg: "bg-red-100",
          icon: Crown,
          label: "Administrador",
        };
      case "advisor":
        return {
          color: "text-blue-600",
          bg: "bg-blue-100",
          icon: UserCheck,
          label: "Asesor Legal",
        };
      case "user":
        return {
          color: "text-green-600",
          bg: "bg-green-100",
          icon: User,
          label: "Usuario",
        };
      default:
        return {
          color: "text-gray-600",
          bg: "bg-gray-100",
          icon: User,
          label: "Usuario",
        };
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "active":
        return {
          color: "text-green-600",
          bg: "bg-green-100",
          icon: CheckCircle,
          label: "Activo",
        };
      case "pending":
        return {
          color: "text-yellow-600",
          bg: "bg-yellow-100",
          icon: AlertCircle,
          label: "Pendiente",
        };
      case "suspended":
        return {
          color: "text-red-600",
          bg: "bg-red-100",
          icon: Ban,
          label: "Suspendido",
        };
      default:
        return {
          color: "text-gray-600",
          bg: "bg-gray-100",
          icon: AlertCircle,
          label: "Desconocido",
        };
    }
  };

  const handleUserAction = (userId: string, action: string) => {
    console.log(`Action ${action} for user ${userId}`);
    // Implementar acciones del usuario
  };

  const stats = {
    total: users.length,
    active: users.filter((u) => u.status === "active").length,
    pending: users.filter((u) => u.status === "pending").length,
    advisors: users.filter((u) => u.role === "advisor").length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-bold text-[#383B43] mb-4">
            Gestión de Usuarios
          </h1>
          <p className="text-gray-600 mt-1 text-xl">
            Administra usuarios, asesores y permisos del sistema
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary flex items-center"
        >
          <UserPlus className="h-5 w-5 mr-2" />
          Nuevo Usuario
        </motion.button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg mr-4">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Usuarios</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg mr-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Usuarios Activos</p>
              <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg mr-4">
              <AlertCircle className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pendientes</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.pending}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg mr-4">
              <UserCheck className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Asesores Legales</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.advisors}
              </p>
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
            placeholder="Buscar usuarios..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">Todos los roles</option>
            <option value="admin">Administradores</option>
            <option value="advisor">Asesores</option>
            <option value="user">Usuarios</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">Todos los estados</option>
            <option value="active">Activos</option>
            <option value="pending">Pendientes</option>
            <option value="suspended">Suspendidos</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-gray-900">
                  Usuario
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">
                  Rol
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">
                  Estado
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">
                  Documentos
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">
                  Última Actividad
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, index) => {
                const roleConfig = getRoleConfig(user.role);
                const statusConfig = getStatusConfig(user.status);
                const RoleIcon = roleConfig.icon;
                const StatusIcon = statusConfig.icon;

                return (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                          {user.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {user.name}
                          </p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${roleConfig.bg} ${roleConfig.color}`}
                      >
                        <RoleIcon className="h-3 w-3 mr-1" />
                        {roleConfig.label}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.color}`}
                      >
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig.label}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm text-gray-900">
                        <p>{user.documentsCount} documentos</p>
                        {user.role === "advisor" && (
                          <p className="text-gray-600">
                            {user.consultationsCount} consultas
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm text-gray-600">
                        <p>
                          Registrado:{" "}
                          {new Date(user.createdAt).toLocaleDateString()}
                        </p>
                        {user.lastLogin ? (
                          <p>
                            Último acceso:{" "}
                            {new Date(user.lastLogin).toLocaleDateString()}
                          </p>
                        ) : (
                          <p className="text-yellow-600">Sin acceso</p>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedUser(user.id)}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                          title="Ver detalles"
                        >
                          <Eye className="h-4 w-4 text-gray-500" />
                        </button>
                        <button
                          onClick={() => handleUserAction(user.id, "edit")}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                          title="Editar usuario"
                        >
                          <Edit className="h-4 w-4 text-gray-500" />
                        </button>
                        {user.status === "active" ? (
                          <button
                            onClick={() => handleUserAction(user.id, "suspend")}
                            className="p-2 hover:bg-gray-100 rounded-lg"
                            title="Suspender usuario"
                          >
                            <Ban className="h-4 w-4 text-gray-500" />
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              handleUserAction(user.id, "activate")
                            }
                            className="p-2 hover:bg-gray-100 rounded-lg"
                            title="Activar usuario"
                          >
                            <CheckCircle className="h-4 w-4 text-gray-500" />
                          </button>
                        )}
                        <div className="relative">
                          <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <MoreVertical className="h-4 w-4 text-gray-500" />
                          </button>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State */}
      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No se encontraron usuarios
          </h3>
          <p className="text-gray-500 mb-4">
            {searchTerm || filterRole !== "all" || filterStatus !== "all"
              ? "Intenta ajustar los filtros de búsqueda"
              : "No hay usuarios registrados en el sistema"}
          </p>
          {!searchTerm && filterRole === "all" && filterStatus === "all" && (
            <button className="btn-primary">
              <UserPlus className="h-5 w-5 mr-2" />
              Agregar Usuario
            </button>
          )}
        </div>
      )}

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            {(() => {
              const user = users.find((u) => u.id === selectedUser);
              if (!user) return null;

              const roleConfig = getRoleConfig(user.role);
              const statusConfig = getStatusConfig(user.status);
              const RoleIcon = roleConfig.icon;
              const StatusIcon = statusConfig.icon;

              return (
                <>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                        {user.avatar}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {user.name}
                        </h3>
                        <p className="text-gray-600">{user.email}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <div
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${roleConfig.bg} ${roleConfig.color}`}
                          >
                            <RoleIcon className="h-3 w-3 mr-1" />
                            {roleConfig.label}
                          </div>
                          <div
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.color}`}
                          >
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {statusConfig.label}
                          </div>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedUser(null)}
                      className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <Eye className="h-5 w-5 text-gray-500" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">
                          Documentos
                        </h4>
                        <p className="text-gray-700">{user.documentsCount}</p>
                      </div>
                      {user.role === "advisor" && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">
                            Consultas
                          </h4>
                          <p className="text-gray-700">
                            {user.consultationsCount}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">
                        Fecha de Registro
                      </h4>
                      <p className="text-gray-700">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">
                        Último Acceso
                      </h4>
                      <p className="text-gray-700">
                        {user.lastLogin
                          ? new Date(user.lastLogin).toLocaleString()
                          : "Sin acceso registrado"}
                      </p>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => setSelectedUser(null)}
                        className="btn-secondary"
                      >
                        Cerrar
                      </button>
                      <button className="btn-primary">Editar Usuario</button>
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

export default AdminUsersPage;
