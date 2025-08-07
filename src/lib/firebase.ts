// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "xtreme-quickshifter-ai-assist",
  appId: "1:320303709470:web:1c7d04224aaef1342fdd0f",
  storageBucket: "xtreme-quickshifter-ai-assist.appspot.com",
  apiKey: "AIzaSyDjNTPvUJrTC2RFACdQ2im-UBt3LNeFAoU",
  authDomain: "xtreme-quickshifter-ai-assist.firebaseapp.com",
  messagingSenderId: "320303709470",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export { app };
