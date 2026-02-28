

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBD9WyZlAIKeNnkhZWMLctHZMNpqqw1TrY",
  authDomain: "react-auth-app-21511.firebaseapp.com",
  projectId: "react-auth-app-21511",
  storageBucket: "react-auth-app-21511.firebasestorage.app",
  messagingSenderId: "285379096743",
  appId: "1:285379096743:web:bc31523090d34bf4792b82",
  measurementId: "G-8BPFCKBK4F",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);