/* ==========================================================
   CẤU HÌNH FIREBASE CHO APP LUYỆN THI V-SAT
   Thầy chỉ cần sửa file này (2 chỗ), không cần sửa file khác.
   ========================================================== */

/* 1) Dán đoạn firebaseConfig lấy ở Firebase Console
      (Project settings > Your apps > Web app > SDK setup and configuration > Config)
      thay cho đoạn mẫu bên dưới. */
window.FIREBASE_CONFIG = {
  apiKey: "DAN_API_KEY_VAO_DAY",
  authDomain: "ten-du-an.firebaseapp.com",
  projectId: "ten-du-an",
  storageBucket: "ten-du-an.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};

/* 2) Gmail của thầy cô làm Quản trị (viết thường, trong dấu ngoặc kép,
      cách nhau bằng dấu phẩy). Nhớ ghi đúng các email này trong Quy tắc
      bảo mật Firestore (file firestore.rules). */
window.ADMIN_EMAILS = [
  "email-cua-thay@gmail.com"
];
