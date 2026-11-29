import CryptoJS from "crypto-js";

const secretKey = import.meta.env.VITE_BYCRYPT_SECRET_KEY; // Replace with a secure, environment-based key in production

const EncryptionService = {
  /**
   * Encrypts a JavaScript object into a string
   * @param {Object} data - The object to encrypt
   * @returns {string} - Encrypted string
   */
  encryptObject: (data:any) => {
    if (typeof data !== "object") {
      throw new Error("Input must be an object");
    }
    const jsonString = JSON.stringify(data); // Convert the object to a JSON string
    return CryptoJS.AES.encrypt(jsonString, secretKey).toString();
  },

  /**
   * Decrypts a string back into a JavaScript object
   * @param {string} encryptedData - The encrypted string
   * @returns {Object} - Decrypted object
   */
  decryptObject: (encryptedData:any) => {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedData, secretKey);
      const jsonString = bytes.toString(CryptoJS.enc.Utf8);
      return JSON.parse(jsonString); // Convert JSON string back to an object
    } catch (error) {
      throw new Error("Decryption failed. Ensure the secret key and data are correct.");
    }
  },
};

export default EncryptionService;
