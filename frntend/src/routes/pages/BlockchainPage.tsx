import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Link,
  Hash,
  Eye,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
  Copy,
  ExternalLink,
  Zap,
  Lock,
  Key,
  FileText,
  Coins,
} from "lucide-react";
import { ethers } from "ethers";

const BlockchainPage: React.FC = () => {
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Dirección del contrato inteligente de registro de documentos
  const contractAddress = "0x1234567890abcdef1234567890abcdef12345678";

  const blockchainStats = [
    {
      title: "Documentos Registrados",
      value: "1,247",
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "NFTs Emitidos",
      value: "89",
      icon: Coins,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      title: "Firmas Digitales",
      value: "2,156",
      icon: Key,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Hash Verificados",
      value: "100%",
      icon: CheckCircle,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
  ];

  const recentTransactions = [
    {
      id: "tx_001",
      type: "document_registration",
      hash: "0x1234567890abcdef...",
      document: "Contrato de Compraventa",
      timestamp: "2024-01-15 14:30:25",
      status: "confirmed",
      gasUsed: "0.0023 ETH",
    },
    {
      id: "tx_002",
      type: "nft_mint",
      hash: "0xabcdef1234567890...",
      document: "Acuerdo de Confidencialidad",
      timestamp: "2024-01-15 13:15:42",
      status: "confirmed",
      gasUsed: "0.0018 ETH",
    },
    {
      id: "tx_003",
      type: "digital_signature",
      hash: "0x567890abcdef1234...",
      document: "Poder Notarial",
      timestamp: "2024-01-15 12:45:18",
      status: "pending",
      gasUsed: "0.0009 ETH",
    },
  ];

  const nftMilestones = [
    {
      id: "nft_001",
      title: "Documento Creado",
      description: "NFT emitido al crear un nuevo documento legal",
      rarity: "common",
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      id: "nft_002",
      title: "Revisión Completada",
      description: "NFT por completar la revisión legal del documento",
      rarity: "rare",
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      id: "nft_003",
      title: "Firma Digital",
      description: "NFT por realizar firma digital del documento",
      rarity: "epic",
      icon: Key,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      id: "nft_004",
      title: "Registro Blockchain",
      description: "NFT por registrar documento en blockchain",
      rarity: "legendary",
      icon: Shield,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
  ];

  const handleRegisterDocument = async (contractAddress: string) => {
    setIsProcessing(true);
    try {
      const provider = new ethers.JsonRpcProvider(
        "https://rpc.ankr.com/eth_goerli"
      );
      const wallet = ethers.Wallet.createRandom().connect(provider);

      const contractABI = [
        "function registerDocument(string memory docHash) public returns (bool)",
      ];
      const contract = new ethers.Contract(
        contractAddress,
        contractABI,
        wallet
      );

      const documentHash = ethers.keccak256(
        ethers.toUtf8Bytes("documento legal")
      );

      try {
        const tx = await contract.registerDocument(documentHash);
        await tx.wait();
        alert("Documento registrado exitosamente en la blockchain");
      } catch (err) {
        alert("Error al registrar el documento: " + (err as any).message);
      }
    } catch (error) {
      alert("Error en el proceso de registro: " + (error as any).message);
    }
    setIsProcessing(false);
  };

  const handleVerifyHash = async (hash: string) => {
   
    const provider = new ethers.JsonRpcProvider(
      "https://rpc.ankr.com/eth_goerli"
    );
    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
    const contractABI = [
      "function isDocumentRegistered(string memory docHash) public view returns (bool)",
    ];
    const contract = new ethers.Contract(
      contractAddress,
      contractABI,
      provider
    );

    try {
      const isRegistered = await contract.isDocumentRegistered(hash);
      if (isRegistered) {
        alert("El documento está registrado y verificado en la blockchain");
      } else {
        alert("El documento no se encuentra registrado en la blockchain");
      }
    } catch (err) {
      alert("Error al verificar el hash: " + (err as any).message);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "text-green-600 bg-green-100";
      case "pending":
        return "text-yellow-600 bg-yellow-100";
      case "failed":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return CheckCircle;
      case "pending":
        return Clock;
      case "failed":
        return AlertCircle;
      default:
        return Clock;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-5xl font-bold text-[#383B43] mb-4">Blockchain</h1>
        <p className="text-gray-600 mt-1 text-xl">
          Registra y verifica tus documentos legales de forma inmutable y segura
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {blockchainStats.map((stat, index) => {
          const StatIcon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-center">
                <div className={`p-3 ${stat.bg} rounded-lg mr-4`}>
                  <StatIcon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="card hover:shadow-xl transition-all duration-200 cursor-pointer"
          onClick={() => handleRegisterDocument(contractAddress)}
        >
          <div className="text-center">
            <div className="p-4 bg-primary-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Upload className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Registrar Documento
            </h3>
            <p className="text-gray-600 text-sm">
              Registra un documento en blockchain para garantizar su
              inmutabilidad
            </p>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="card hover:shadow-xl transition-all duration-200 cursor-pointer"
        >
          <div className="text-center">
            <div className="p-4 bg-green-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Eye className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Verificar Hash</h3>
            <p className="text-gray-600 text-sm">
              Verifica la autenticidad de un documento mediante su hash
            </p>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="card hover:shadow-xl transition-all duration-200 cursor-pointer"
        >
          <div className="text-center">
            <div className="p-4 bg-purple-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Coins className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Emitir NFT</h3>
            <p className="text-gray-600 text-sm">
              Crea un NFT para marcar hitos importantes del proceso legal
            </p>
          </div>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Transacciones Recientes
        </h2>
        <div className="card">
          <div className="space-y-4">
            {recentTransactions.map((tx, index) => {
              const StatusIcon = getStatusIcon(tx.status);
              const statusColor = getStatusColor(tx.status);

              return (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Hash className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {tx.document}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {tx.type === "document_registration" &&
                          "Registro de documento"}
                        {tx.type === "nft_mint" && "Emisión de NFT"}
                        {tx.type === "digital_signature" && "Firma digital"}
                      </p>
                      <p className="text-xs text-gray-500">{tx.timestamp}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}
                      >
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{tx.gasUsed}</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => copyToClipboard(tx.hash)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                        title="Copiar hash"
                      >
                        <Copy className="h-4 w-4 text-gray-500" />
                      </button>
                      <button
                        onClick={() => handleVerifyHash(tx.hash)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                        title="Verificar hash"
                      >
                        <ExternalLink className="h-4 w-4 text-gray-500" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* NFT Milestones */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          NFTs de Hitos Legales
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {nftMilestones.map((nft, index) => {
            const NFTIcon = nft.icon;
            return (
              <motion.div
                key={nft.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="card hover:shadow-xl transition-all duration-200"
              >
                <div className="text-center">
                  <div
                    className={`p-4 ${nft.bg} rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center`}
                  >
                    <NFTIcon className={`h-8 w-8 ${nft.color}`} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {nft.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {nft.description}
                  </p>
                  <div
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      nft.rarity === "legendary"
                        ? "bg-yellow-100 text-yellow-800"
                        : nft.rarity === "epic"
                        ? "bg-purple-100 text-purple-800"
                        : nft.rarity === "rare"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <Zap className="h-3 w-3 mr-1" />
                    {nft.rarity.charAt(0).toUpperCase() + nft.rarity.slice(1)}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Processing Status */}
      {isProcessing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-8 w-full max-w-md text-center"
          >
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Registrando Documento en Blockchain
            </h3>
            <p className="text-gray-600 mb-4">
              Ejecutando transacción en la red Ethereum...
            </p>
            <div className="bg-gray-100 rounded-lg p-3">
              <p className="text-sm text-gray-600">
                Hash del documento: 0x1234567890abcdef...
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Gas estimado: 0.0023 ETH
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default BlockchainPage;
