/*
  MODE LOKAL (default): biarkan "null" -> data hanya tersimpan di HP ini.

  MODE SINKRON ANTAR HP: ganti null dengan firebaseConfig dari Firebase Console
  (lihat PANDUAN.md bagian B). Contoh bentuknya:

  window.FIREBASE_CONFIG = {
    apiKey: "AIza....",
    authDomain: "nama-proyek.firebaseapp.com",
    projectId: "nama-proyek",
    storageBucket: "nama-proyek.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef"
  };
*/
window.FIREBASE_CONFIG = null;
