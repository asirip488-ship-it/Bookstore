// Firebase Configuration
// To get these values:
// 1. Go to Firebase Console (console.firebase.google.com)
// 2. Create a project and add a Web App
// 3. Enable Firestore Database in "Test Mode"
const firebaseConfig = {
    apiKey: "AIzaSyBmwq4w66dk_i2hGn986anWQNeTOjenvgs",
    authDomain: "pilabooks-407c4.firebaseapp.com",
    projectId: "pilabooks-407c4",
    storageBucket: "pilabooks-407c4.firebasestorage.app",
    messagingSenderId: "815170593214",
    appId: "1:815170593214:web:c02eaa28e3eeb08d2dd9ef"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();
