import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyA2fF8ZmMWgS771Q3JfbK14kiL3so4DSlQ",
    authDomain: "Tproject-fits-1fc1a.firebaseapp.com",
    projectId: "project-fits-1fc1a",
    storageBucket: "project-fits-1fc1a.firebasestorage.app",
    messagingSenderId: "960048815709",
    appId: "1:960048815709:web:830c55f83eace63891f7b4",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();