// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract InvestmentTracker {
    // Mapping: adresse → montant investi
    mapping(address => uint256) public investments;
    
    // Propriétaire du contrat
    address public owner;
    
    // Événements
    event InvestmentMade(address indexed investor, uint256 amount);
    event Withdrawn(address indexed owner, uint256 amount);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
    
    // Modificateur: restreint au propriétaire
    modifier onlyOwner() {
        require(msg.sender == owner, "Seul le proprietaire peut executer cette action");
        _;
    }
    
    constructor() {
        owner = msg.sender;
    }
    
    // 1️⃣ INVESTIR - Stocke le montant par adresse
    function invest() public payable {
        require(msg.value > 0, "Montant doit etre superieur a 0");
        investments[msg.sender] += msg.value;
        emit InvestmentMade(msg.sender, msg.value);
    }
    
    // 2️⃣ CONSULTER son propre investissement
    function getMyInvestment() public view returns (uint256) {
        return investments[msg.sender];
    }
    
    // 3️⃣ CONSULTER une autre adresse (admin seulement)
    function getInvestmentByAddress(address _investor) public view onlyOwner returns (uint256) {
        return investments[_investor];
    }
    
    // 4️⃣ TRANSFÉRER la propriété (admin seulement)
    function transferOwnership(address newOwner) public onlyOwner {
        require(newOwner != address(0), "Adresse invalide");
        address oldOwner = owner;
        owner = newOwner;
        emit OwnershipTransferred(oldOwner, newOwner);
    }
    
    // 5️⃣ RETIRER les fonds (admin seulement)
    function withdraw() public onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "Pas de fonds a retirer");
        payable(owner).transfer(balance);
        emit Withdrawn(owner, balance);
    }
    
    // Fallback pour recevoir directement des POL
    receive() external payable {
        invest();
    }
}