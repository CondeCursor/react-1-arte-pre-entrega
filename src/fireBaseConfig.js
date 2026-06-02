import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBNpx0bkrrHo8IfMAuxmkAFGjhbZDdPdG4",
  authDomain: "tienda-de-arte-2ee3c.firebaseapp.com",
  projectId: "tienda-de-arte-2ee3c",
  storageBucket: "tienda-de-arte-2ee3c.firebasestorage.app",
  messagingSenderId: "1079810599592",
  appId: "1:1079810599592:web:95c6b75108c44c18f9709d",
  measurementId: "G-F0QC9X82X4"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore y exportarlo para usarlo en tus containers
export const dataBase = getFirestore(app);