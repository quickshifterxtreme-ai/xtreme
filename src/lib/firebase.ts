
'use server';

import {initializeApp, getApps, getApp} from 'firebase/app';
import { getAI, getGenerativeModel } from "firebase/ai";

const firebaseConfig = {
  "projectId": "xtreme-quickshifter-ai-assist",
  "appId": "1:320303709470:web:1c7d04224aaef1342fdd0f",
  "storageBucket": "xtreme-quickshifter-ai-assist.firebasestorage.app",
  "apiKey": "AIzaSyDjNTPvUJrTC2RFACdQ2im-UBt3LNeFAoU",
  "authDomain": "xtreme-quickshifter-ai-assist.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "320303709470"
};

// Initialize FirebaseApp
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
