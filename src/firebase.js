import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBS6wnw2ORUgc4ZRkn4O0SCMA2VUCAz9SY",
  authDomain: "weddingc17-7f329.firebaseapp.com",
  projectId: "weddingc17-7f329",
  storageBucket: "weddingc17-7f329.firebasestorage.app",
  messagingSenderId: "132769190025",
  appId: "1:132769190025:web:fd16d5a3f8561591fd7658",
  measurementId: "G-YH9G898HWC"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {});
}

export { analytics, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp };
export default app;
