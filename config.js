// 接好料 ReMat 的 Firebase 設定（已填好，不用再改）
const firebaseConfig = {
  apiKey: "AIzaSyAo6-TG94E4A9tvpimYSmIu0ciYYJUAHGQ",
  authDomain: "remat-8e08c.firebaseapp.com",
  projectId: "remat-8e08c",
  storageBucket: "remat-8e08c.firebasestorage.app",
  messagingSenderId: "762912259858",
  appId: "1:762912259858:web:ba5afce9144954b655bdcb",
  measurementId: "G-HS0E35B645",
  // App Check 的 reCAPTCHA v3「網站金鑰」。留空 = 不啟用。
  appCheckKey: ""
};

// ↓ 這一行不要動
window.REMAT_FIREBASE_CONFIG = firebaseConfig;
