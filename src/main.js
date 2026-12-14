import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index"; // Import the router
import { db, auth } from "./firebase.js"; // Import Firebase services
import "./style.css"; // Import global styles
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

const app = createApp(App);

// Utiliser le router
app.use(router);

// Monter l'application

app.use(Toast, {
  transition: "Vue-Toastification__bounce",
  maxToasts: 3,
  newestOnTop: true,
  timeout: 5000,
  closeOnClick: false,
  pauseOnFocusLoss: false,
});
app.mount("#app");
// Logs de debug
console.log("Application Vue montée");
console.log("Firestore DB:", db);
console.log("Firebase Auth:", auth);
