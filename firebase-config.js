const firebaseConfig = {
  apiKey: "AIzaSyDDrgUn-Z239VXW96lBgy9BCaG0HAF0Z4U",
  authDomain: "smartaccidentdetection-29f6a.firebaseapp.com",
  databaseURL: "https://smartaccidentdetection-29f6a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smartaccidentdetection-29f6a",
  storageBucket: "smartaccidentdetection-29f6a.appspot.com",
  messagingSenderId: "1068721193208",
  appId: "1:1068721193208:web:6d7b62f0ec724a53d0fb0d"
};

firebase.initializeApp(firebaseConfig);

const database = firebase.database();
database.ref("accidents").push(accidentData);
