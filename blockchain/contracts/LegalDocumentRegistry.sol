// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

/**
 * @title LegalDocumentRegistry
 * @dev Contrato para registrar y verificar documentos legales en blockchain
 */
contract LegalDocumentRegistry is AccessControl, ReentrancyGuard, Pausable {
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");
    
    struct Document {
        bytes32 hash;
        address author;
        uint256 timestamp;
        string title;
        string documentType;
        bool isVerified;
        address verifiedBy;
        uint256 verificationTimestamp;
    }
    
    struct Signature {
        address signer;
        bytes signature;
        uint256 timestamp;
        bool isValid;
    }
    
    // Mapping from document ID to document details
    mapping(bytes32 => Document) public documents;
    
    // Mapping from document ID to array of signatures
    mapping(bytes32 => Signature[]) public documentSignatures;
    
    // Mapping to check if a document exists
    mapping(bytes32 => bool) public documentExists;
    
    // Mapping from address to their document count
    mapping(address => uint256) public userDocumentCount;
    
    // Array of all document IDs for enumeration
    bytes32[] public allDocuments;
    
    // Events
    event DocumentRegistered(
        bytes32 indexed documentId,
        address indexed author,
        string title,
        string documentType,
        uint256 timestamp
    );
    
    event DocumentVerified(
        bytes32 indexed documentId,
        address indexed verifier,
        uint256 timestamp
    );
    
    event DocumentSigned(
        bytes32 indexed documentId,
        address indexed signer,
        uint256 timestamp
    );
    
    event DocumentRevoked(
        bytes32 indexed documentId,
        address indexed revoker,
        uint256 timestamp
    );
    
    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ADMIN_ROLE, msg.sender);
        _grantRole(VERIFIER_ROLE, msg.sender);
    }
    
    /**
     * @dev Registra un nuevo documento en el blockchain
     */
    function registerDocument(
        bytes32 _documentId,
        bytes32 _hash,
        string memory _title,
        string memory _documentType
    ) external whenNotPaused nonReentrant {
        require(!documentExists[_documentId], "Document already exists");
        require(_hash != bytes32(0), "Invalid document hash");
        require(bytes(_title).length > 0, "Title cannot be empty");
        
        documents[_documentId] = Document({
            hash: _hash,
            author: msg.sender,
            timestamp: block.timestamp,
            title: _title,
            documentType: _documentType,
            isVerified: false,
            verifiedBy: address(0),
            verificationTimestamp: 0
        });
        
        documentExists[_documentId] = true;
        userDocumentCount[msg.sender]++;
        allDocuments.push(_documentId);
        
        emit DocumentRegistered(_documentId, msg.sender, _title, _documentType, block.timestamp);
    }
    
    /**
     * @dev Verifica un documento (solo verificadores autorizados)
     */
    function verifyDocument(bytes32 _documentId) 
        external 
        onlyRole(VERIFIER_ROLE) 
        whenNotPaused 
    {
        require(documentExists[_documentId], "Document does not exist");
        require(!documents[_documentId].isVerified, "Document already verified");
        
        documents[_documentId].isVerified = true;
        documents[_documentId].verifiedBy = msg.sender;
        documents[_documentId].verificationTimestamp = block.timestamp;
        
        emit DocumentVerified(_documentId, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Firma un documento digitalmente
     */
    function signDocument(bytes32 _documentId, bytes memory _signature) 
        external 
        whenNotPaused 
        nonReentrant 
    {
        require(documentExists[_documentId], "Document does not exist");
        require(_signature.length > 0, "Invalid signature");
        
        // Verificar que el firmante no haya firmado ya este documento
        Signature[] storage signatures = documentSignatures[_documentId];
        for (uint i = 0; i < signatures.length; i++) {
            require(signatures[i].signer != msg.sender, "Already signed by this address");
        }
        
        documentSignatures[_documentId].push(Signature({
            signer: msg.sender,
            signature: _signature,
            timestamp: block.timestamp,
            isValid: true
        }));
        
        emit DocumentSigned(_documentId, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Obtiene información de un documento
     */
    function getDocument(bytes32 _documentId) 
        external 
        view 
        returns (
            bytes32 hash,
            address author,
            uint256 timestamp,
            string memory title,
            string memory documentType,
            bool isVerified,
            address verifiedBy,
            uint256 verificationTimestamp
        ) 
    {
        require(documentExists[_documentId], "Document does not exist");
        
        Document memory doc = documents[_documentId];
        return (
            doc.hash,
            doc.author,
            doc.timestamp,
            doc.title,
            doc.documentType,
            doc.isVerified,
            doc.verifiedBy,
            doc.verificationTimestamp
        );
    }
    
    /**
     * @dev Obtiene el número de firmas de un documento
     */
    function getDocumentSignatureCount(bytes32 _documentId) 
        external 
        view 
        returns (uint256) 
    {
        require(documentExists[_documentId], "Document does not exist");
        return documentSignatures[_documentId].length;
    }
    
    /**
     * @dev Obtiene una firma específica de un documento
     */
    function getDocumentSignature(bytes32 _documentId, uint256 _index) 
        external 
        view 
        returns (
            address signer,
            bytes memory signature,
            uint256 timestamp,
            bool isValid
        ) 
    {
        require(documentExists[_documentId], "Document does not exist");
        require(_index < documentSignatures[_documentId].length, "Invalid signature index");
        
        Signature memory sig = documentSignatures[_documentId][_index];
        return (sig.signer, sig.signature, sig.timestamp, sig.isValid);
    }
    
    /**
     * @dev Verifica si un documento ha sido firmado por una dirección específica
     */
    function hasSignedDocument(bytes32 _documentId, address _signer) 
        external 
        view 
        returns (bool) 
    {
        if (!documentExists[_documentId]) return false;
        
        Signature[] memory signatures = documentSignatures[_documentId];
        for (uint i = 0; i < signatures.length; i++) {
            if (signatures[i].signer == _signer && signatures[i].isValid) {
                return true;
            }
        }
        return false;
    }
    
    /**
     * @dev Obtiene el número total de documentos registrados
     */
    function getTotalDocuments() external view returns (uint256) {
        return allDocuments.length;
    }
    
    /**
     * @dev Obtiene documentos por página (para paginación)
     */
    function getDocumentsPaginated(uint256 _offset, uint256 _limit) 
        external 
        view 
        returns (bytes32[] memory) 
    {
        require(_offset < allDocuments.length, "Offset out of bounds");
        
        uint256 end = _offset + _limit;
        if (end > allDocuments.length) {
            end = allDocuments.length;
        }
        
        bytes32[] memory result = new bytes32[](end - _offset);
        for (uint256 i = _offset; i < end; i++) {
            result[i - _offset] = allDocuments[i];
        }
        
        return result;
    }
    
    /**
     * @dev Revoca la validez de una firma (solo admin)
     */
    function revokeSignature(bytes32 _documentId, address _signer) 
        external 
        onlyRole(ADMIN_ROLE) 
    {
        require(documentExists[_documentId], "Document does not exist");
        
        Signature[] storage signatures = documentSignatures[_documentId];
        for (uint i = 0; i < signatures.length; i++) {
            if (signatures[i].signer == _signer) {
                signatures[i].isValid = false;
                break;
            }
        }
        
        emit DocumentRevoked(_documentId, _signer, block.timestamp);
    }
    
    /**
     * @dev Pausa el contrato (solo admin)
     */
    function pause() external onlyRole(ADMIN_ROLE) {
        _pause();
    }
    
    /**
     * @dev Despausa el contrato (solo admin)
     */
    function unpause() external onlyRole(ADMIN_ROLE) {
        _unpause();
    }
    
    /**
     * @dev Agrega un nuevo verificador (solo admin)
     */
    function addVerifier(address _verifier) external onlyRole(ADMIN_ROLE) {
        _grantRole(VERIFIER_ROLE, _verifier);
    }
    
    /**
     * @dev Remueve un verificador (solo admin)
     */
    function removeVerifier(address _verifier) external onlyRole(ADMIN_ROLE) {
        _revokeRole(VERIFIER_ROLE, _verifier);
    }
}
