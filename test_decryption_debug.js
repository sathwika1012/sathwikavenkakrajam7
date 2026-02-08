const fs = require('fs');
const path = require('path');

function decryptStudentsData(encryptedText) {
    const keyStr = "mySuperSecretKeyForStudents";
    const keyBytes = new TextEncoder().encode(keyStr);

    // Decode base64 to binary string
    try {
        const binaryStr = atob(encryptedText);
        const len = binaryStr.length;
        const bytes = new Uint8Array(len);

        // Convert binary string to byte array
        for (let i = 0; i < len; i++) {
            bytes[i] = binaryStr.charCodeAt(i);
        }

        // XOR decryption
        const decryptedBytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            decryptedBytes[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
        }

        // Decode UTF-8 to string
        const jsonStr = new TextDecoder().decode(decryptedBytes);
        return JSON.parse(jsonStr);
    } catch (e) {
        console.error("Decryption failed:", e.message);
        return null;
    }
}

try {
    const encryptedStudentsData = fs.readFileSync('encrypted_data.txt', 'utf8');
    const studentsData = decryptStudentsData(encryptedStudentsData);

    if (studentsData) {
        console.log("Decryption successful. Keys found:", Object.keys(studentsData));
        if (studentsData.ds1 && studentsData.ds2) {
            console.log("SUCCESS: DS1 and DS2 keys are present.");
        } else {
            console.log("FAILURE: DS1 or DS2 keys are MISSING.");
        }
    } else {
        console.log("Decryption failed.");
    }

} catch (err) {
    console.error("Error reading file:", err);
}
