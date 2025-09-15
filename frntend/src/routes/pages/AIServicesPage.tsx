import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  FileText,
  Languages,
  CheckCircle,
  Zap,
  Upload,
  Download,
  Eye,
  Edit,
  ArrowRight,
  Sparkles,
  Target,
  Clock,
  Shield,
} from "lucide-react";

const AIServicesPage: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const aiServices = [
    {
      id: "analyze",
      title: "Análisis de Documentos",
      description:
        "Análisis inteligente de documentos legales para detectar riesgos, inconsistencias y oportunidades de mejora",
      icon: Target,
      color: "text-blue-600",
      bg: "bg-blue-100",
      features: [
        "Detección de riesgos legales",
        "Análisis de cláusulas problemáticas",
        "Sugerencias de mejoras",
        "Evaluación de cumplimiento normativo",
      ],
      processingTime: "2-5 segundos",
    },
    {
      id: "correct",
      title: "Corrección de Texto",
      description:
        "Corrección automática de gramática, ortografía y estilo en documentos legales",
      icon: Edit,
      color: "text-green-600",
      bg: "bg-green-100",
      features: [
        "Corrección gramatical avanzada",
        "Verificación ortográfica",
        "Mejoras de estilo y claridad",
        "Terminología legal precisa",
      ],
      processingTime: "1-2 segundos",
    },
    {
      id: "translate",
      title: "Traducción",
      description:
        "Traducción automática de documentos legales preservando el contexto y terminología especializada",
      icon: Languages,
      color: "text-purple-600",
      bg: "bg-purple-100",
      features: [
        "Soporte multiidioma",
        "Preservación del contexto legal",
        "Terminología especializada",
        "Traducción certificada",
      ],
      processingTime: "3-8 segundos",
    },
    {
      id: "generate",
      title: "Generación de Contratos",
      description:
        "Generación automática de contratos y documentos legales basados en plantillas y parámetros específicos",
      icon: FileText,
      color: "text-orange-600",
      bg: "bg-orange-100",
      features: [
        "Plantillas personalizables",
        "Cláusulas dinámicas",
        "Evaluación de riesgos",
        "Cumplimiento automático",
      ],
      processingTime: "5-10 segundos",
    },
  ];

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
  };

  const handleProcessDocument = async () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setSelectedService(null);
    }, 3000);
  };

  const selectedServiceData = aiServices.find(
    (service) => service.id === selectedService
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-5xl font-bold text-[#383B43] mb-4">
          Servicios de IA
        </h1>
        <p className="text-gray-600 mt-1 text-xl">
          Potencia tus documentos legales con inteligencia artificial avanzada
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg mr-4">
              <Brain className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Servicios Activos</p>
              <p className="text-2xl font-bold text-gray-900">
                {aiServices.length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg mr-4">
              <Zap className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Documentos Procesados</p>
              <p className="text-2xl font-bold text-gray-900">1,247</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg mr-4">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Tiempo Ahorrado</p>
              <p className="text-2xl font-bold text-gray-900">156h</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-lg mr-4">
              <Shield className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Precisión</p>
              <p className="text-2xl font-bold text-gray-900">98.7%</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {aiServices.map((service, index) => {
          const ServiceIcon = service.icon;

          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`card hover:shadow-xl transition-all duration-200 cursor-pointer ${
                selectedService === service.id ? "ring-2 ring-primary-500" : ""
              }`}
              onClick={() => handleServiceSelect(service.id)}
            >
              <div className="flex items-start mb-4">
                <div className={`p-3 ${service.bg} rounded-lg mr-4`}>
                  <ServiceIcon className={`h-6 w-6 ${service.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {service.description}
                  </p>
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock className="h-3 w-3 mr-1" />
                    {service.processingTime}
                  </div>
                </div>
                {selectedService === service.id && (
                  <CheckCircle className="h-5 w-5 text-primary-600" />
                )}
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-900">
                  Características:
                </h4>
                <ul className="space-y-1">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <Sparkles className="h-3 w-3 mr-2 text-primary-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleServiceSelect(service.id);
                }}
                className="w-full mt-4 btn-primary flex items-center justify-center"
              >
                Seleccionar Servicio
                <ArrowRight className="h-4 w-4 ml-2" />
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Service Details Modal */}
      {selectedServiceData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center mb-6">
              <div className={`p-3 ${selectedServiceData.bg} rounded-lg mr-4`}>
                <selectedServiceData.icon
                  className={`h-6 w-6 ${selectedServiceData.color}`}
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {selectedServiceData.title}
                </h3>
                <p className="text-gray-600">
                  {selectedServiceData.description}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Upload Document */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                  Subir Documento
                </h4>
                <p className="text-gray-600 mb-4">
                  Arrastra y suelta tu documento aquí o haz clic para
                  seleccionar
                </p>
                <button className="btn-primary">
                  <Upload className="h-4 w-4 mr-2" />
                  Seleccionar Archivo
                </button>
                <p className="text-xs text-gray-500 mt-2">
                  Formatos soportados: PDF, DOC, DOCX, TXT (máx. 10MB)
                </p>
              </div>

              {/* Processing Status */}
              {isProcessing && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 mr-3"></div>
                    <div>
                      <p className="font-medium text-blue-900">
                        Procesando documento...
                      </p>
                      <p className="text-sm text-blue-700">
                        Esto puede tomar {selectedServiceData.processingTime}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Results Preview */}
              {!isProcessing && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-3">
                    Vista Previa de Resultados
                  </h4>
                  <div className="bg-white border rounded-lg p-4 min-h-[200px] flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <Eye className="h-8 w-8 mx-auto mb-2" />
                      <p>
                        Los resultados aparecerán aquí después del procesamiento
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <button
                  onClick={() => setSelectedService(null)}
                  className="btn-secondary"
                  disabled={isProcessing}
                >
                  Cancelar
                </button>
                <div className="flex space-x-3">
                  <button
                    className="btn-secondary flex items-center"
                    disabled={isProcessing}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Descargar
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleProcessDocument}
                    disabled={isProcessing}
                    className="btn-primary flex items-center"
                  >
                    <Brain className="h-4 w-4 mr-2" />
                    {isProcessing ? "Procesando..." : "Procesar Documento"}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AIServicesPage;
