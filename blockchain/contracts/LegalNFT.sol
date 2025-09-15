// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title LegalNFT
 * @dev NFT contract para representar hitos importantes en documentos legales
 */
contract LegalNFT is ERC721, ERC721URIStorage, AccessControl, ReentrancyGuard, Pausable {
    using Counters for Counters.Counter;
    
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    
    Counters.Counter private _tokenIdCounter;
    
    struct NFTMetadata {
        bytes32 documentId;
        string milestone; // "created", "reviewed", "approved", "signed"
        address creator;
        uint256 timestamp;
        string documentTitle;
        string documentType;
        bool isTransferable;
    }
    
    // Mapping from token ID to NFT metadata
    mapping(uint256 => NFTMetadata) public nftMetadata;
    
    // Mapping from document ID to array of token IDs
    mapping(bytes32 => uint256[]) public documentTokens;
    
    // Mapping from milestone to token count
    mapping(string => uint256) public milestoneTokenCount;
    
    // Events
    event LegalNFTMinted(
        uint256 indexed tokenId,
        bytes32 indexed documentId,
        address indexed recipient,
        string milestone,
        string tokenURI
    );
    
    event NFTTransferabilityChanged(
        uint256 indexed tokenId,
        bool isTransferable
    );
    
    constructor() ERC721("Setlem NFT", "LCPNFT") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
    }
    
    /**
     * @dev Mintea un NFT para un hito de documento legal
     */
    function mintLegalNFT(
        address _to,
        bytes32 _documentId,
        string memory _milestone,
        string memory _documentTitle,
        string memory _documentType,
        string memory _tokenURI,
        bool _isTransferable
    ) external onlyRole(MINTER_ROLE) whenNotPaused nonReentrant returns (uint256) {
        require(_to != address(0), "Cannot mint to zero address");
        require(_documentId != bytes32(0), "Invalid document ID");
        require(bytes(_milestone).length > 0, "Milestone cannot be empty");
        require(bytes(_tokenURI).length > 0, "Token URI cannot be empty");
        
        _tokenIdCounter.increment();
        uint256 tokenId = _tokenIdCounter.current();
        
        _safeMint(_to, tokenId);
        _setTokenURI(tokenId, _tokenURI);
        
        nftMetadata[tokenId] = NFTMetadata({
            documentId: _documentId,
            milestone: _milestone,
            creator: msg.sender,
            timestamp: block.timestamp,
            documentTitle: _documentTitle,
            documentType: _documentType,
            isTransferable: _isTransferable
        });
        
        documentTokens[_documentId].push(tokenId);
        milestoneTokenCount[_milestone]++;
        
        emit LegalNFTMinted(tokenId, _documentId, _to, _milestone, _tokenURI);
        
        return tokenId;
    }
    
    /**
     * @dev Obtiene todos los tokens de un documento específico
     */
    function getDocumentTokens(bytes32 _documentId) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return documentTokens[_documentId];
    }
    
    /**
     * @dev Obtiene metadata completa de un NFT
     */
    function getNFTMetadata(uint256 _tokenId) 
        external 
        view 
        returns (
            bytes32 documentId,
            string memory milestone,
            address creator,
            uint256 timestamp,
            string memory documentTitle,
            string memory documentType,
            bool isTransferable
        ) 
    {
        require(_ownerOf(_tokenId) != address(0), "Token does not exist");
        
        NFTMetadata memory metadata = nftMetadata[_tokenId];
        return (
            metadata.documentId,
            metadata.milestone,
            metadata.creator,
            metadata.timestamp,
            metadata.documentTitle,
            metadata.documentType,
            metadata.isTransferable
        );
    }
    
    /**
     * @dev Obtiene el número de tokens por hito
     */
    function getMilestoneTokenCount(string memory _milestone) 
        external 
        view 
        returns (uint256) 
    {
        return milestoneTokenCount[_milestone];
    }
    
    /**
     * @dev Obtiene todos los tokens de un propietario
     */
    function getOwnerTokens(address _owner) 
        external 
        view 
        returns (uint256[] memory) 
    {
        uint256 tokenCount = balanceOf(_owner);
        uint256[] memory tokens = new uint256[](tokenCount);
        uint256 currentIndex = 0;
        
        for (uint256 i = 1; i <= _tokenIdCounter.current(); i++) {
            if (_ownerOf(i) == _owner) {
                tokens[currentIndex] = i;
                currentIndex++;
            }
        }
        
        return tokens;
    }
    
    /**
     * @dev Cambia la transferibilidad de un NFT (solo admin)
     */
    function setTransferability(uint256 _tokenId, bool _isTransferable) 
        external 
        onlyRole(ADMIN_ROLE) 
    {
        require(_ownerOf(_tokenId) != address(0), "Token does not exist");
        
        nftMetadata[_tokenId].isTransferable = _isTransferable;
        
        emit NFTTransferabilityChanged(_tokenId, _isTransferable);
    }
    
    /**
     * @dev Override de transferFrom para verificar transferibilidad
     */
    function transferFrom(address from, address to, uint256 tokenId) 
        public 
        virtual 
        override(ERC721) 
    {
        require(nftMetadata[tokenId].isTransferable, "Token is not transferable");
        super.transferFrom(from, to, tokenId);
    }
    
    /**
     * @dev Override de safeTransferFrom para verificar transferibilidad
     */
    function safeTransferFrom(address from, address to, uint256 tokenId, bytes memory data) 
        public 
        virtual 
        override(ERC721) 
    {
        require(nftMetadata[tokenId].isTransferable, "Token is not transferable");
        super.safeTransferFrom(from, to, tokenId, data);
    }
    
    /**
     * @dev Quema un NFT (solo el propietario o admin)
     */
    function burn(uint256 _tokenId) 
        external 
    {
        require(
            _isApprovedOrOwner(msg.sender, _tokenId) || hasRole(ADMIN_ROLE, msg.sender),
            "Not authorized to burn this token"
        );
        
        // Actualizar contadores
        string memory milestone = nftMetadata[_tokenId].milestone;
        if (milestoneTokenCount[milestone] > 0) {
            milestoneTokenCount[milestone]--;
        }
        
        // Eliminar metadata
        delete nftMetadata[_tokenId];
        
        _burn(_tokenId);
    }
    
    /**
     * @dev Obtiene el número total de tokens minteados
     */
    function totalSupply() external view returns (uint256) {
        return _tokenIdCounter.current();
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
     * @dev Agrega un nuevo minter (solo admin)
     */
    function addMinter(address _minter) external onlyRole(ADMIN_ROLE) {
        _grantRole(MINTER_ROLE, _minter);
    }
    
    /**
     * @dev Remueve un minter (solo admin)
     */
    function removeMinter(address _minter) external onlyRole(ADMIN_ROLE) {
        _revokeRole(MINTER_ROLE, _minter);
    }
    
    // Required overrides
    function _beforeTokenTransfer(address from, address to, uint256 tokenId, uint256 batchSize)
        internal
        whenNotPaused
        override(ERC721)
    {
        super._beforeTokenTransfer(from, to, tokenId, batchSize);
    }
    
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }
    
    function _burn(uint256 tokenId) internal override(ERC721, ERC721URIStorage) {
        super._burn(tokenId);
    }
    
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
