// firebase.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGX5_DQXM8pINfdamE5-ETbSLRlBFH8wU",
  authDomain: "dbapotek-932eb.firebaseapp.com",
  projectId: "dbapotek-932eb",
  storageBucket: "dbapotek-932eb.firebasestorage.app",
  messagingSenderId: "421369065795",
  appId: "1:421369065795:web:a99de482376fca9ccbbff6",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
// Storage sudah tidak digunakan lagi