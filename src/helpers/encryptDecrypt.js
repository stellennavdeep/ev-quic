import * as aesjs from 'aes-js';

// Get encryption keys from environment variables
// Priority: 1. localStorage (for temporary browser console setup), 2. process.env, 3. fallback
let encryptionKey = null;
let encryptionIV = null;

// Check localStorage first (allows setting keys via browser console)
if (typeof window !== 'undefined') {
  try {
    const storedKey = localStorage.getItem('REACT_APP_ENCRYPTION_KEY');
    const storedIV = localStorage.getItem('REACT_APP_ENCRYPTION_IV');
    if (storedKey && storedKey.length === 32) encryptionKey = storedKey;
    if (storedIV && storedIV.length === 16) encryptionIV = storedIV;
  } catch (e) {
    // Ignore localStorage errors
  }
}

// Fall back to environment variables
encryptionKey = encryptionKey || process.env.REACT_APP_ENCRYPTION_KEY;
encryptionIV = encryptionIV || process.env.REACT_APP_ENCRYPTION_IV;

// Last resort: fallback keys (won't work with server, but allows code to run)
if (!encryptionKey || encryptionKey.length !== 32) {
  encryptionKey = '0123456789abcdef0123456789abcdef'; // 32 characters - TEMPORARY
}
if (!encryptionIV || encryptionIV.length !== 16) {
  encryptionIV = '0123456789abcdef'; // 16 characters - TEMPORARY
}

export function AES_256_CBC_encrypt(message, key, iv) {
    try {
        if (!message || !key || !iv) {
            console.error('❌ AES_256_CBC_encrypt: Missing required parameters');
            console.error('Message:', message ? 'exists' : 'missing');
            console.error('Key:', key ? 'exists' : 'missing');
            console.error('IV:', iv ? 'exists' : 'missing');
            return null;
        }

        // Convert key and message to bytes
        let keyBytes = stringToByteArray(key);
        let messageBytes = stringToByteArray(message);

        // Convert IV to bytes
        let ivBytes = stringToByteArray(iv);

        // Pad the message to multiple of 16 bytes
        messageBytes = padBytes(messageBytes);

        // Create AES cipher object
        let aesCipher = new aesjs.ModeOfOperation.cbc(keyBytes, ivBytes);

        // Encrypt the message bytes
        let encryptedBytes = aesCipher.encrypt(messageBytes);

        // Convert encrypted bytes to hexadecimal string
        let encryptedHex = bytesToHexString(encryptedBytes);

        if (!encryptedHex) {
            console.error('❌ AES_256_CBC_encrypt: Encryption resulted in empty string');
            return null;
        }

        return encryptedHex;
    } catch (error) {
        console.error('❌ AES_256_CBC_encrypt ERROR:', error);
        console.error('Error details:', {
            message: error.message,
            stack: error.stack
        });
        return null;
    }
}

export function AES_256_CBC_decrypt(encryptedHex, key, iv) {
    try {
        // Convert key and IV to bytes
        let keyBytes = stringToByteArray(key);
        let ivBytes = stringToByteArray(iv);

        // Convert encrypted string to bytes
        let encryptedBytes = hexStringToBytes(encryptedHex);

        // Create AES cipher object
        let aesCipher = new aesjs.ModeOfOperation.cbc(keyBytes, ivBytes);

        // Decrypt the encrypted bytes
        let decryptedBytes = aesCipher.decrypt(encryptedBytes);

        // Remove padding
        let decryptedMessage = unpadBytes(decryptedBytes);

        // Convert decrypted bytes to string
        return byteArrayToString(decryptedMessage);
    } catch (error) {
        // console.log(`error ----->>>>`, error);
    }
}

// Padding functions
function padBytes(input) {
    let blockSize = 16;
    let padding = blockSize - (input.length % blockSize);
    let paddedInput = new Uint8Array(input.length + padding);
    paddedInput.set(input);
    for (let i = input.length; i < paddedInput.length; i++) {
        paddedInput[i] = padding;
    }
    return paddedInput;
}

function unpadBytes(paddedInput) {
    let padding = paddedInput[paddedInput.length - 1];
    return paddedInput.slice(0, paddedInput.length - padding);
}

// Utility functions
function stringToByteArray(str) {
    let byteArray = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) {
        byteArray[i] = str.charCodeAt(i);
    }
    return byteArray;
}

function byteArrayToString(byteArray) {
    let str = '';
    for (let i = 0; i < byteArray.length; i++) {
        str += String.fromCharCode(byteArray[i]);
    }
    return str;
}

function bytesToHexString(byteArray) {
    let hexString = '';
    for (let i = 0; i < byteArray.length; i++) {
        let hex = (byteArray[i] & 0xff).toString(16);
        hex = (hex.length === 1) ? '0' + hex : hex;
        hexString += hex;
    }
    return hexString;
}

function hexStringToBytes(hexString) {
    let byteArray = [];
    for (let i = 0; i < hexString.length; i += 2) {
        byteArray.push(parseInt(hexString.substr(i, 2), 16));
    }
    return new Uint8Array(byteArray);
}

export function decryptResponseData(resp) {
    let data = AES_256_CBC_decrypt(resp, encryptionKey, encryptionIV);
    return (data)
}

export function encryptedPayload(payload) {
    // Check if using fallback keys (for development)
    const hasEnvKeys = process.env.REACT_APP_ENCRYPTION_KEY && process.env.REACT_APP_ENCRYPTION_IV;
    const hasLocalStorageKeys = typeof window !== 'undefined' && 
      localStorage.getItem('REACT_APP_ENCRYPTION_KEY') && 
      localStorage.getItem('REACT_APP_ENCRYPTION_IV');
    const isUsingFallback = !hasEnvKeys && !hasLocalStorageKeys;
    
    if (isUsingFallback) {
        console.warn('⚠️⚠️⚠️ USING FALLBACK ENCRYPTION KEYS - SERVER WILL REJECT REQUESTS ⚠️⚠️⚠️');
        console.warn('⚠️ You MUST set the actual keys for sign-in to work!');
        console.warn('⚠️ OPTION 1 - Set via Browser Console (temporary):');
        console.warn('   localStorage.setItem("REACT_APP_ENCRYPTION_KEY", "your_32_char_key")');
        console.warn('   localStorage.setItem("REACT_APP_ENCRYPTION_IV", "your_16_char_iv")');
        console.warn('   Then refresh the page.');
        console.warn('⚠️ OPTION 2 - Create .env file (permanent):');
        console.warn('   1. Run: node create-env.js');
        console.warn('   2. Or manually create .env file in project root');
        console.warn('   3. Add: REACT_APP_ENCRYPTION_KEY=your_key (32 chars)');
        console.warn('   4. Add: REACT_APP_ENCRYPTION_IV=your_iv (16 chars)');
        console.warn('   5. Restart: npm start');
    }
    
    // Validate key lengths
    if (!encryptionKey || encryptionKey.length !== 32) {
        console.error(`❌ Invalid encryption key length: ${encryptionKey ? encryptionKey.length : 0}. Expected 32 characters for AES-256.`);
        return null;
    }
    
    if (!encryptionIV || encryptionIV.length !== 16) {
        console.error(`❌ Invalid IV length: ${encryptionIV ? encryptionIV.length : 0}. Expected 16 characters.`);
        return null;
    }
    
    let data = AES_256_CBC_encrypt(payload, encryptionKey, encryptionIV);
    
    if (!data) {
        console.error('❌ Encryption function returned null/undefined');
        console.error('This will cause the payload to be empty and server will reject with 400 Bad Request');
        return null;
    }
    
    return data;
}

// Example usage
// let key = '0123456789abcdef0123456789abcdef';
// let iv = '0123456789abcdef';
// let message = 'Hello, world!';

// let encryptedHex = AES_256_CBC_encrypt(message, key, iv);
// console.log('Encrypted:', encryptedHex);

// let decryptedMessage = AES_256_CBC_decrypt(encryptedHex, key, iv);
// console.log('Decrypted:', decryptedMessage);