// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract VeriTrust {

    mapping(bytes32 => bool) public certificates;

    event CertificateAdded(bytes32 certificateHash);

    function addCertificate(bytes32 _hash) public {
        require(!certificates[_hash], "Certificate already exists");
        certificates[_hash] = true;
        emit CertificateAdded(_hash);
    }

    function verifyCertificate(bytes32 _hash) public view returns (bool) {
        return certificates[_hash];
    }
}