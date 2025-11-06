// This configuration is now more secure, loading the API key from an environment variable.
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "vercellink.firebaseapp.com",
  projectId: "vercellink",
  storageBucket: "vercellink.appspot.com",
  messagingSenderId: "1087265485434",
  appId: "1:1087265485434:web:78a3a9b1c0d2e3f4a5b6c7",
  measurementId: "G-12345ABCDE"
};
