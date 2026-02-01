
  
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js"; 
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
  
  const firebaseConfig = {
    apiKey: "AIzaSyCynS0fBEQNjZ51eRJS4GPHqBUJaZ8j2EA",
    authDomain: "ecommerce-217d0.firebaseapp.com",
    projectId: "ecommerce-217d0",
    storageBucket: "ecommerce-217d0.firebasestorage.app",
    messagingSenderId: "1063978456472",
    appId: "1:1063978456472:web:95e50d9f7a8b32e42a07ed"
  };

  const app = initializeApp(firebaseConfig);
await setDoc(doc(db, "cities", "LA"), {
  name: "laptop",
  brand: "hp",
  quantity: "8"
});

window.dynamicproduct = () => {
    console.log("successful");
}