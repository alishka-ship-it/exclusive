// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"

const firebaseConfig = {
    apiKey: "AIzaSyCDWWEvI9y7YI2NZ2jwu7DHlmeWHB-_Bh8",
    authDomain: "register-b704c.firebaseapp.com",
    projectId: "register-b704c",
    storageBucket: "register-b704c.firebasestorage.app",
    messagingSenderId: "750365205708",
    appId: "1:750365205708:web:1fd9f7a3c369f2a47f0e69",
    measurementId: "G-HYNBCHNVYJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)