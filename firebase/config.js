import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCtgErVDq-R1FCRopOj__VWk-WwahPhKDM",
  authDomain: "shopezz-bc617.firebaseapp.com",
  projectId: "shopezz-bc617",
  storageBucket: "shopezz-bc617.firebasestorage.app",
  messagingSenderId: "342593500771",
  appId: "1:342593500771:web:19cfc5a3bbdb44805eea56",
  measurementId: "G-GZTQCPZSPK"
};


const app = initializeApp(firebaseConfig);


let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
} catch {
  auth = getAuth(app);
}


const database = getDatabase(app, "https://shopezz-bc617-default-rtdb.firebaseio.com/");

export { app, auth, database };
