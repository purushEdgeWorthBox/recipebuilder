
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA2EN4f93a-w_gJ5SPnhrAdcC17GxkaELE",
  authDomain: "freshot-dev.firebaseapp.com",
  projectId: "freshot-dev",
  storageBucket: "freshot-dev.appspot.com",
  messagingSenderId: "968004212913",
  appId: "1:968004212913:web:42da67267de7af77a16a90",
  measurementId: "G-ZCXP4W71E4"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db,app };
