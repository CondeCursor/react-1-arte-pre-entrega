JavaScript
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyBNpx0bkrrHo8IfMAuxmkAFGjhbZDdPdG4",
  authDomain: "tienda-de-arte-2ee3c.firebaseapp.com",
  projectId: "tienda-de-arte-2ee3c",
  storageBucket: "tienda-de-arte-2ee3c.firebasestorage.app",
  messagingSenderId: "1079810599592",
  appId: "1:1079810599592:web:95c6b75108c44c18f9709d",
  measurementId: "G-F0QC9X82X4"
};

// 1. Inicializar la app
const app = initializeApp(firebaseConfig);

// 2. Inicializar los servicios
const db = getFirestore(app);
const auth = getAuth(app);

// 3. Exportar todo junto al final
export { app, db, auth };