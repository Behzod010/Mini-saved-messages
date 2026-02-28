// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";

// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCd4Gefv_lShA94BQiIQWVhFLbMuozhuAA",
//   authDomain: "mini-chat-app-clobe.firebaseapp.com",
//   projectId: "mini-chat-app-clobe",
//   storageBucket: "mini-chat-app-clobe.firebasestorage.app",
//   messagingSenderId: "299397092172",
//   appId: "1:299397092172:web:1c3307e34c286672e2f5e9",
//   measurementId: "G-RJBDE6EBR4"
// };
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const db = getFirestore(app);

// // import { initializeApp } from "firebase/app";
// // import { getAuth } from "firebase/auth";
// // import { getAnalytics } from "firebase/analytics";

// // const firebaseConfig = {
// //   apiKey: "AIzaSyCd4Gefv_lShA94BQiIQWVhFLbMuozhuAA",
// //   authDomain: "mini-chat-app-clobe.firebaseapp.com",
// //   projectId: "mini-chat-app-clobe",
// //   storageBucket: "mini-chat-app-clobe.firebasestorage.app",
// //   messagingSenderId: "299397092172",
// //   appId: "1:299397092172:web:1c3307e34c286672e2f5e9",
// //   measurementId: "G-RJBDE6EBR4"
// // };

// // const app = initializeApp(firebaseConfig);

// // export const auth = getAuth(app);
// // // export const db = getFirestore(app);

// // getAnalytics(app);

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCd4Gefv_lShA94BQiIQWVhFLbMuozhuAA",
  authDomain: "mini-chat-app-clobe.firebaseapp.com",
  projectId: "mini-chat-app-clobe",
  storageBucket: "mini-chat-app-clobe.firebasestorage.app",
  messagingSenderId: "299397092172",
  appId: "1:299397092172:web:1c3307e34c286672e2f5e9",
  measurementId: "G-RJBDE6EBR4"
};

const app = initializeApp(firebaseConfig);

// ✅ export qilamiz
export const auth = getAuth(app);
export const db = getFirestore(app);
