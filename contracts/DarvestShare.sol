// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title DarvestShare
 * @dev NFT représentant une part d'investissement dans un projet DARVEST
 * @dev Chaque mint = 1 NFT = 1 part = 0.01 POL
 */
contract DarvestShare is ERC721URIStorage, Ownable {
    // Compteur manuel
    uint256 private _tokenIds;
    
    // Prix d'une part (0.01 POL)
    uint256 public mintPrice = 0.01 ether;
    
    // Association tokenId -> montant investi
    mapping(uint256 => uint256) public investmentAmounts;
    
    // Association tokenId -> date du mint
    mapping(uint256 => uint256) public mintTimestamps;

    event NFTMinted(address indexed to, uint256 indexed tokenId, uint256 amount);
    event MintPriceUpdated(uint256 newPrice);

    /**
     * @dev Constructeur : initialise le NFT et définit le propriétaire
     */
    constructor() 
        ERC721("Darvest Share", "DRVST")
        Ownable(msg.sender)  // ⚠️ NOUVEAU : Ownable nécessite l'adresse du owner
    {}

    /**
     * @dev Mint un nouveau NFT (part d'investissement)
     * @param to Adresse du destinataire
     * @param tokenURI Métadonnées du NFT (image, description)
     */
    function mintShare(address to, string memory tokenURI) 
        public 
        payable 
        returns (uint256)
    {
        require(msg.value >= mintPrice, "Envoyez au moins 0.01 POL");
        
        _tokenIds += 1;
        uint256 newTokenId = _tokenIds;
        
        _safeMint(to, newTokenId);
        _setTokenURI(newTokenId, tokenURI);
        
        investmentAmounts[newTokenId] = msg.value;
        mintTimestamps[newTokenId] = block.timestamp;
        
        emit NFTMinted(to, newTokenId, msg.value);
        
        return newTokenId;
    }

    /**
     * @dev Retrait des fonds (seulement le propriétaire)
     */
    function withdraw() public onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "Rien a retirer");
        payable(owner()).transfer(balance);
    }

    /**
     * @dev Modifier le prix du mint (seulement le propriétaire)
     */
    function setMintPrice(uint256 _newPrice) public onlyOwner {
        mintPrice = _newPrice;
        emit MintPriceUpdated(_newPrice);
    }

    /**
     * @dev Récupère le dernier tokenId minté
     */
    function getCurrentTokenId() public view returns (uint256) {
        return _tokenIds;
    }
}