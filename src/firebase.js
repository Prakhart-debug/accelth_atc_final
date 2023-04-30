// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, RecaptchaVerifier } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBLbFLQiFAPqYbE-GAg32ZCXHOPclwpT9M",
    authDomain: "mark20.firebaseapp.com",
    projectId: "mark20",
    storageBucket: "mark20.appspot.com",
    messagingSenderId: "799895799179",
    appId: "1:799895799179:web:7287c623a39386b2175b8e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
// auth.tenantId = "myTenantId1";

// const recaptchaVerifier = new RecaptchaVerifier("sign-in-button", {
//     "size": "invisible",
//     "callback": function (response)
//     {
//         // reCAPTCHA solved, you can proceed with
//         // phoneAuthProvider.verifyPhoneNumber(...).
//         onSolvedRecaptcha();
//     }
// }, auth);
const db = getFirestore(app);

export { auth, db };
