import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDGqLa17aFuRpnQk4JOgmviDD6ftpDLkEs",
  authDomain: "modern-it-services.firebaseapp.com",
  projectId: "modern-it-services",
  storageBucket: "modern-it-services.firebasestorage.app",
  messagingSenderId: "696636532403",
  appId: "1:696636532403:web:39a4c54b98a8093bd572c6"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
