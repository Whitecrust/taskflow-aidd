// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBS2FypMuDmbpKEXsRnBQIBRr1DHqnPoAI",
    authDomain: "taskflow-aidd-15e40.firebaseapp.com",
    projectId: "taskflow-aidd-15e40",
    storageBucket: "taskflow-aidd-15e40.firebasestorage.app",
    messagingSenderId: "391045691181",
    appId: "1:391045691181:web:35c1a34ae4e704a41205a4",
    measurementId: "G-S11W6KYQE5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);