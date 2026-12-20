/* ==========================================================
   CẤU HÌNH FIREBASE CHO APP LUYỆN THI V-SAT
   Thầy chỉ cần sửa file này (2 chỗ), không cần sửa file khác.
   ========================================================== */

/* 1) Dán đoạn firebaseConfig lấy ở Firebase Console
      (Project settings > Your apps > Web app > SDK setup and configuration > Config)
      thay cho đoạn mẫu bên dưới. */
window.FIREBASE_CONFIG = {
 apiKey: "AIzaSyBCQWBruL3ho61iOagUsBEIhXg1ZLy553E",
  authDomain: "luyenthi-vsat.firebaseapp.com",
  projectId: "luyenthi-vsat",
  storageBucket: "luyenthi-vsat.firebasestorage.app",
  messagingSenderId: "656839334475",
  appId: "1:656839334475:web:37a45bb38e558afbb94bce",
  measurementId: "G-NFQPQBS8R3"
};

/* 2) Gmail của thầy cô làm Quản trị (viết thường, trong dấu ngoặc kép,
      cách nhau bằng dấu phẩy). Nhớ ghi đúng các email này trong Quy tắc
      bảo mật Firestore (file firestore.rules). */
window.ADMIN_EMAILS = [
  "nukanthanh995@gmail.com"
];
