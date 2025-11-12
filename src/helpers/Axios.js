import axios from "axios";
import { api } from "../config";
import { get } from "lodash";
import { encryptedPayload } from './encryptDecrypt'
import { decryptResponseData } from './encryptDecrypt'

const instance = axios.create({
  baseURL: api.API_URL,
  // baseURL: "http://localhost:4000/v1/",
});

let isRefreshing = false;
let failedQueue = [];

// Process all failed request
const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

instance.interceptors.request.use((config) => {
  let token;
  // token = JSON.parse(sessionStorage.getItem("token")) ? JSON.parse(sessionStorage.getItem("token"))?.accessToken : null;
  if (JSON.parse(sessionStorage.getItem("token")) !== null) {
    token = JSON.parse(sessionStorage.getItem("token")) ? JSON.parse(sessionStorage.getItem("token"))?.accessToken : null;
  } else if (JSON.parse(localStorage.getItem("token")) !== null) {
    token = JSON.parse(localStorage.getItem("token")) ? JSON.parse(localStorage.getItem("token"))?.accessToken : null;
  }

  // Set headers
  config.headers = config.headers || {};
  config.headers['Content-Type'] = 'application/json';
  config.headers['Accept'] = 'application/json';
  
  if (token)
    config.headers["Authorization"] = token;
    
  if (config.data != undefined) {
    const originalData = config.data;
    const payloadString = encodeURI(JSON.stringify(config.data));
    
    const encrypted = encryptedPayload(payloadString);
    
    if (encrypted && typeof encrypted === 'string' && encrypted.length > 0) {
      // Ensure format is exactly {"data":"encrypted_string"}
      config.data = { data: encrypted };
      console.log('✅ Payload encrypted successfully, format: {"data":"encrypted_string"}');
    } else {
      console.error('❌ ENCRYPTION FAILED!');
      console.error('Original payload:', originalData);
      console.error('Encrypted result:', encrypted);
      console.error('SOLUTION: Set REACT_APP_ENCRYPTION_KEY (32 chars) and REACT_APP_ENCRYPTION_IV (16 chars) in your .env file');
      console.error('For local development, create a .env file in the project root with these variables');
      // Reject the request instead of sending invalid data
      return Promise.reject(new Error('Encryption failed: Missing or invalid encryption keys. Please set REACT_APP_ENCRYPTION_KEY (32 chars) and REACT_APP_ENCRYPTION_IV (16 chars) in your .env file.'));
    }
  }
  return config;
});

instance.interceptors.response.use(
  (response) => {
    // Check if there's encrypted data to decrypt
    if (response?.data?.payload) {
      try {
        // Decrypt the encrypted data
        const decryptedData = decryptResponseData(response?.data?.payload);
        response.data.payload = JSON.parse(decodeURI(decryptedData));
      } catch (error) {
        console.error('Decryption failed:', error);
        // Optionally reject the response or handle it according to your needs
        return Promise.reject(new Error('Failed to decrypt response data.'));
      }
    }
    return response.data;
  },
  (error) => {
    const originalRequest = error.config;
    const responseStatus = get(error, "response.status", "");

    // If refresh token fails
    if (
      responseStatus === 401 &&
      error.config.url.indexOf("refresh-token") != -1
    ) {
      processQueue(error, null);
      isRefreshing = false;
      return Promise.reject(error);
    }

    if (responseStatus === 401 && error.config.url.indexOf("login") != -1) {
      return Promise.reject(error);
    }

    // Check if original request
    if (responseStatus === 401 && !originalRequest._retry) {
      // Push all the failed request due to expired token in queue
      if (isRefreshing) {
        return new Promise((resolve, reject) =>
          failedQueue.push({ resolve, reject })
        )
          .then((token) => {
            originalRequest.headers["Authorization"] = "Token " + token;
            return instance(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      // Try to refresh token
      return new Promise((resolve, reject) => {
        let token;
        // token = JSON.parse(sessionStorage.getItem("token")) ? JSON.parse(sessionStorage.getItem("token"))?.accessToken : null;
        if (JSON.parse(sessionStorage.getItem("token")) !== null) {
          token = JSON.parse(sessionStorage.getItem("token")) ? JSON.parse(sessionStorage.getItem("token"))?.refreshToken : null;
        } else if (JSON.parse(localStorage.getItem("token")) !== null) {
          token = JSON.parse(localStorage.getItem("token")) ? JSON.parse(localStorage.getItem("token"))?.refreshToken : null;
        }


        const refreshToken = JSON.parse(sessionStorage.getItem("token"))?.refreshToken;
        // const request = { refreshToken };
        const request = { refreshToken: token };
        axios
          .post(`${api.API_URL}/auth/refreshToken`, request)
          .then((response) => {
            const token = get(response.payload, "accessToken", "");
            const refreshToken = get(
              response.payload,
              "refreshToken",
              ""
            );
            sessionStorage.setItem("token", JSON.stringify(response.payload));
            localStorage.setItem("token", JSON.stringify(response.payload));

            // await window.localStorage.setItem("access_token", token);
            // await window.localStorage.setItem("refresh_token", refreshToken);
            instance.defaults.headers.common["Authorization"] = token;
            originalRequest.headers["Authorization"] = token;
            processQueue(null, token);
            resolve(instance(originalRequest));
          })
          .catch((err) => {
            console.log('norefreshtoken');
            // const homeURL = window.location.protocol + '//' + window.location.hostname + '/login';
            const homeURL = process.env.REACT_APP_SOCKET_HOST + '/login';
            processQueue(err, null);
            window.location.href = homeURL;
            window.localStorage.clear();
            window.sessionStorage.clear();
            reject(err);
          })
          .finally(() => {
            isRefreshing = false;
          });
      });
    } else {
      return Promise.reject(error);
    }
  }
);

export default instance;