// src/firebase.js

// Import modular functions from Firebase
import {initializeApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
import {getStorage} from 'firebase/storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCBXecEz7d_vEnjvouYXBhGL1BhfesqW0g',
  authDomain: 'ats-01.firebaseapp.com',
  projectId: 'ats-01',
  storageBucket: 'ats-01.firebasestorage.app',
  messagingSenderId: '684507899840',
  appId: '1:684507899840:web:86a402d3e11e68aa864a25',
  measurementId: 'G-7J5TS43ZJX',
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export {auth, db, storage};
