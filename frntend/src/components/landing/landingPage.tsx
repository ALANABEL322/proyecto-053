import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Brain,
  Video,
  FileText,
  Users,
  CheckCircle,
  ArrowRight,
  Star,
  Globe,
  Lock,
} from "lucide-react";

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: "Inteligencia Artificial",
      description:
        "Análisis, corrección, traducción y redacción automática de contratos legales",
    },
    {
      icon: Shield,
      title: "Blockchain Seguro",
      description:
        "Registro inmutable, firmas digitales y NFTs para máxima seguridad",
    },
    {
      icon: Video,
      title: "Videoconferencias",
      description:
        "Validación de acuerdos en tiempo real con grabación y análisis",
    },
    {
      icon: FileText,
      title: "Automatización",
      description:
        "Plantillas legales dinámicas y personalizables para cada caso",
    },
  ];

  const benefits = [
    "Reducción del 80% en tiempo de procesamiento",
    "Seguridad blockchain inmutable",
    "Asesoría legal 24/7 disponible",
    "Cumplimiento normativo automático",
    "Trazabilidad completa de procesos",
    "Integración con sistemas existentes",
  ];

  const testimonials = [
    {
      name: "María González",
      role: "Directora Legal, TechCorp",
      content:
        "Setlem revolucionó nuestros procesos legales. La integración de IA y blockchain nos da una seguridad sin precedentes.",
      rating: 5,
    },
    {
      name: "Carlos Ruiz",
      role: "Abogado Senior",
      content:
        "La plataforma más innovadora que he usado. Las videoconferencias con validación en tiempo real son increíbles.",
      rating: 5,
    },
    {
      name: "Ana Martín",
      role: "CEO, StartupLegal",
      content:
        "Automatización perfecta y asesoría legal instantánea. Nuestros clientes están encantados con la experiencia.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-primary-600 mr-3" />
              <span className="text-2xl font-bold text-gray-900">Setlem</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                Características
              </a>
              <a
                href="#benefits"
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                Beneficios
              </a>
              <a
                href="#testimonials"
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                Testimonios
              </a>
              <button className="btn-secondary">Iniciar Sesión</button>
              <button className="btn-primary">Comenzar Gratis</button>
            </div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl font-bold text-[#383B43] mb-4"
            >
              El Futuro de los Acuerdos Legales
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-600 mt-1 text-xl max-w-3xl mx-auto mb-8"
            >
              Crea, valida y firma acuerdos legales en videollamadas seguras con
              la potencia de la Inteligencia Artificial y la seguridad del
              Blockchain
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <button className="btn-primary flex items-center">
                Comenzar Demo Gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button className="btn-secondary flex items-center">
                <Video className="mr-2 h-5 w-5" />
                Ver Demo en Vivo
              </button>
            </motion.div>
          </div>
        </div>

        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow"></div>
          <div
            className="absolute top-1/3 right-1/4 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#383B43] mb-4">
              Tecnología de Vanguardia
            </h2>
            <p className="text-gray-600 mt-1 text-xl max-w-3xl mx-auto">
              Combinamos las tecnologías más avanzadas para ofrecerte la mejor
              experiencia legal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center hover:shadow-xl transition-all duration-300"
              >
                <feature.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold text-[#383B43] mb-4">
                ¿Por Qué Elegir Setlem?
              </h2>
              <p className="text-gray-600 mt-1 text-xl mb-8">
                Nuestra plataforma ofrece beneficios únicos que transformarán tu
                práctica legal
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center"
                  >
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="glass-effect rounded-2xl p-8">
                <div className="flex items-center mb-6">
                  <Lock className="h-8 w-8 text-primary-600 mr-3" />
                  <span className="text-lg font-semibold">
                    Seguridad Blockchain
                  </span>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <span>Contratos Firmados</span>
                    <span className="font-bold text-primary-600">2,847</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <span>Transacciones Blockchain</span>
                    <span className="font-bold text-green-600">100%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                    <span>Tiempo Promedio</span>
                    <span className="font-bold text-blue-600">15 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#383B43] mb-4">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <p className="text-gray-600 mt-1 text-xl">
              Testimonios reales de profesionales que confían en nosotros
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold text-white mb-4">
              ¿Listo para Revolucionar tu Práctica Legal?
            </h2>
            <p className="text-primary-100 mt-1 text-xl mb-8 max-w-3xl mx-auto">
              Únete a miles de profesionales que ya están utilizando LegalChain
              Pro para transformar sus procesos legales
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl">
                Comenzar Prueba Gratuita de 30 Días
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg transition-all duration-200">
                Solicitar Demo Personalizada
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Shield className="h-8 w-8 text-primary-400 mr-3" />
                <span className="text-xl font-bold">Setlem</span>
              </div>
              <p className="text-gray-400 mb-4">
                La plataforma líder en acuerdos legales digitales con IA y
                Blockchain.
              </p>
              <div className="flex space-x-4">
                <Globe className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Users className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Producto</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Características
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Precios
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Integraciones
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Soporte</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Documentación
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Centro de Ayuda
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contacto
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Estado del Sistema
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacidad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Términos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Seguridad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Cumplimiento
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Setlem. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
