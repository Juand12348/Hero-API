import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAtg9isW02cpzV0N4UfJiSLM1Zk_GBGZ-0",
  authDomain: "nasaapi-34ff4.firebaseapp.com",
  projectId: "nasaapi-34ff4",
  storageBucket: "nasaapi-34ff4.firebasestorage.app",
  messagingSenderId: "707848125285",
  appId: "1:707848125285:web:1337f92ba5157b9aa77f8c",
  measurementId: "G-CJYEHCVQE7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };