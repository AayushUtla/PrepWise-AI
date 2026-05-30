import { initializeApp } from "firebase/app"

import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyDAQnDQT94ui7QLOoZmn_FplWJsKfrQDJ8",
  authDomain: "prepwise-ai-caccd.firebaseapp.com",
  projectId: "prepwise-ai-caccd",
  storageBucket: "prepwise-ai-caccd.firebasestorage.app",
  messagingSenderId: "347182581101",
  appId: "1:347182581101:web:16bec9d7a1260eebd94664",
  measurementId: "G-CF53J261J4"
};

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)

export default app