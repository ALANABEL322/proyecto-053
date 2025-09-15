import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  Share,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import { useAppStore } from "../../store/appStore";

const DocumentsPage: React.FC = () => {
  const { documents, addDocument, updateDocument, deleteDocument } =
    useAppStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || doc.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusConfig = {
    draft: { color: "text-gray-600", bg: "bg-gray-100", icon: Edit },
    review: { color: "text-blue-600", bg: "bg-blue-100", icon: Eye },
    approved: {
      color: "text-green-600",
      bg: "bg-green-100",
      icon: CheckCircle,
    },
    signed: {
      color: "text-purple-600",
      bg: "bg-purple-100",
      icon: CheckCircle,
    },
  };

  const handleCreateDocument = () => {
    const newDoc = {
      title: "Nuevo Documento",
      content: "Contenido del documento...",
      status: "draft" as const,
      author: "Usuario Actual",
    };
    addDocument(newDoc);
    setShowCreateModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-bold text-[#383B43] mb-4">
            Gestión de Documentos
          </h1>
          <p className="text-gray-600 mt-1 text-xl">
            Administra todos tus documentos legales de forma segura
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Nuevo Documento
        </motion.button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar documentos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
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
            <option value="draft">Borrador</option>
            <option value="review">En revisión</option>
            <option value="approved">Aprobado</option>
            <option value="signed">Firmado</option>
          </select>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocuments.map((doc, index) => {
          const statusInfo = statusConfig[doc.status];
          const StatusIcon = statusInfo.icon;

          return (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="card hover:shadow-xl transition-all duration-200"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {doc.title}
                  </h3>
                  <div
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusInfo.bg} ${statusInfo.color}`}
                  >
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                  </div>
                </div>
                <div className="flex space-x-1">
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Eye className="h-4 w-4 text-gray-500" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Edit className="h-4 w-4 text-gray-500" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Share className="h-4 w-4 text-gray-500" />
                  </button>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {doc.content}
              </p>

              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>
                  Creado: {new Date(doc.createdAt).toLocaleDateString()}
                </span>
                <span>
                  Actualizado: {new Date(doc.updatedAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                <button
                  onClick={() => updateDocument(doc.id, { status: "review" })}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Enviar a revisión
                </button>
                <button
                  onClick={() => deleteDocument(doc.id)}
                  className="text-red-600 hover:text-red-700 p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredDocuments.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm || filterStatus !== "all"
              ? "No se encontraron documentos"
              : "No tienes documentos aún"}
          </h3>
          <p className="text-gray-500 mb-4">
            {searchTerm || filterStatus !== "all"
              ? "Intenta ajustar los filtros de búsqueda"
              : "Crea tu primer documento legal para comenzar"}
          </p>
          {!searchTerm && filterStatus === "all" && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary"
            >
              <Plus className="h-5 w-5 mr-2" />
              Crear Documento
            </button>
          )}
        </div>
      )}

      {/* Create Document Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-md"
          >
            <h3 className="text-lg font-semibold mb-4">
              Crear Nuevo Documento
            </h3>
            <p className="text-gray-600 mb-6">
              ¿Deseas crear un nuevo documento legal?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="btn-secondary"
              >
                Cancelar
              </button>
              <button onClick={handleCreateDocument} className="btn-primary">
                Crear
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default DocumentsPage;
