// =========================================================
// Firebase 설정 파일 (firebase-config.js)
// Firebase 콘솔(https://console.firebase.google.com)에서
// 프로젝트 설정 > 내 앱 > SDK 설정 및 구성 값을 복사해 넣으세요.
// =========================================================

const firebaseConfig = {
  apiKey: "AIzaSyD3ECPcLl-ndTZabt3wawGPaceSQZQuQrQ",
  authDomain: "quiz-fd1c3.firebaseapp.com",
  databaseURL: "https://quiz-fd1c3-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "quiz-fd1c3",
  storageBucket: "quiz-fd1c3.firebasestorage.app",
  messagingSenderId: "725639600805",
  appId: "1:725639600805:web:96dc26d89501281b104b4c"
};

// Firebase 앱 초기화
firebase.initializeApp(firebaseConfig);

// Realtime Database(실시간 데이터베이스) 참조 변수 생성
// 이후 index.html, present.html, join.html에서 공통으로 이 db 변수를 사용합니다.
const db = firebase.database();