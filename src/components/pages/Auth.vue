<template>
  <HeadNavbar />
  <div class="auth-container">
    <div class="auth-box">
      <!-- Tabs -->
      <div class="auth-tabs">
        <button :class="{ active: isLogin }" @click="isLogin = true">
          Connection
        </button>
        <button :class="{ active: !isLogin }" @click="isLogin = false">
          Inscription
        </button>
      </div>

      <!-- Titre -->
      <h2 class="auth-title">
        {{ isLogin ? "Heureux de vous revoir" : "Créer un compte" }}
      </h2>
      <p class="auth-subtitle">
        {{
          isLogin
            ? "Connectez vous pour acceder au plan d'investissement et devises"
            : "Inscrivez vous pour acceder au plan d'investissement et devises"
        }}
      </p>

      <!-- Formulaire -->
      <form @submit.prevent="handleSubmit">
        <div v-if="!isLogin" class="form-group">
          <label for="name">Nom et prénoms</label>
          <input
            type="text"
            v-model="fullname"
            id="name"
            @blur="validateName"
            placeholder="Satoshi Nakamoto"
            required
          />
          <p v-if="nameError" class="error-message">{{ nameError }}</p>
        </div>

        <div class="form-group">
          <label for="email">Adresse E-mail</label>
          <input
            type="email"
            v-model="email"
            id="email"
            @blur="validateEmail"
            required
            placeholder="Satosh@gmail.com"
          />
          <p v-if="emailError" class="error-message">{{ emailError }}</p>
        </div>

        <div class="form-group">
          <label for="password">Mot de passe</label>
          <div class="password-input-container">
            <input 
              :type="showPassword ? 'text' : 'password'" 
              v-model="password" 
              id="password" 
              @blur="validatePassword"
              required 
            />
            <button 
              type="button" 
              class="toggle-password" 
              @click="showPassword = !showPassword"
            >
              <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
            </button>
          </div>
          <p v-if="passwordError" class="error-message">{{ passwordError }}</p>
          <p v-if="!isLogin" class="password-requirements">
            Le mot de passe doit contenir au moins :
            <ul>
              <li :class="{ 'valid': hasMinLength }">8 caractères</li>
              <li :class="{ 'valid': hasUpperCase }">Une majuscule</li>
              <li :class="{ 'valid': hasLowerCase }">Une minuscule</li>
              <li :class="{ 'valid': hasNumber }">Un chiffre</li>
              <li :class="{ 'valid': hasSpecialChar }">Un caractère spécial (@, !, &, etc.)</li>
            </ul>
          </p>
        </div>

        <div v-if="!isLogin" class="form-group">
          <label for="confirm">Confirmez votre mot de passe</label>
          <div class="password-input-container">
            <input
              :type="showConfirmPassword ? 'text' : 'password'"
              v-model="confirmPassword"
              id="confirm"
              @blur="validateConfirmPassword"
              required
            />
            <button 
              type="button" 
              class="toggle-password" 
              @click="showConfirmPassword = !showConfirmPassword"
            >
              <i :class="showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
            </button>
          </div>
          <p v-if="confirmPasswordError" class="error-message">{{ confirmPasswordError }}</p>
        </div>

        <button type="submit" class="btn-primary" :disabled="!isFormValid">
          Continuer
        </button>

        <!-- Autres méthodes -->
        <div class="divider"></div>

        <button
          class="btn-secondary google-btn"
          @click.prevent="loginWithGoogle"
        >
          <i class="fab fa-google"></i> Continuer avec Google
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { auth, googleProvider } from "../../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { useRouter } from "vue-router";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { getApp } from "firebase/app";
import  HeadNavbar from "../HeadNavbar.vue";

const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const fullname = ref("");
const isLogin = ref(true);
const router = useRouter();
const emailError = ref("");
const nameError = ref("");
const passwordError = ref("");
const confirmPasswordError = ref("");
const showPassword = ref(false);
const showConfirmPassword = ref(false);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;

// Validation du mot de passe
const hasMinLength = computed(() => password.value.length >= 8);
const hasUpperCase = computed(() => /[A-Z]/.test(password.value));
const hasLowerCase = computed(() => /[a-z]/.test(password.value));
const hasNumber = computed(() => /[0-9]/.test(password.value));
const hasSpecialChar = computed(() => /[!@#$%^&*(),.?":{}|<>]/.test(password.value));

function validateEmail() {
  if (!email.value) {
    emailError.value = "L'email est requis.";
  } else if (!emailRegex.test(email.value)) {
    emailError.value = "Veuillez entrer un email valide.";
  } else {
    emailError.value = "";
  }
}

function validateName() {
  if (!fullname.value) {
    nameError.value = "Le nom est requis.";
  } else if (!nameRegex.test(fullname.value)) {
    nameError.value =
      "Le nom ne doit contenir que des lettres, espaces, tirets et apostrophes.";
  } else {
    nameError.value = "";
  }
}

function validatePassword() {
  if (!password.value) {
    passwordError.value = "Le mot de passe est requis.";
    return;
  }

  const errors = [];
  if (!hasMinLength.value) errors.push("8 caractères minimum");
  if (!hasUpperCase.value) errors.push("une majuscule");
  if (!hasLowerCase.value) errors.push("une minuscule");
  if (!hasNumber.value) errors.push("un chiffre");
  if (!hasSpecialChar.value) errors.push("un caractère spécial");

  if (errors.length > 0) {
    passwordError.value = `Le mot de passe doit contenir ${errors.join(", ")}.`;
  } else {
    passwordError.value = "";
  }

  // Valider aussi la confirmation si elle existe
  if (confirmPassword.value) {
    validateConfirmPassword();
  }
}

function validateConfirmPassword() {
  if (!confirmPassword.value) {
    confirmPasswordError.value = "La confirmation du mot de passe est requise.";
    return;
  }

  if (password.value !== confirmPassword.value) {
    confirmPasswordError.value = "Les mots de passe ne correspondent pas.";
  } else {
    confirmPasswordError.value = "";
  }
}

const isFormValid = computed(() => {
  if (isLogin.value) {
    return email.value && password.value && !emailError.value;
  } else {
    return (
      email.value &&
      password.value &&
      confirmPassword.value &&
      fullname.value &&
      !emailError.value &&
      !nameError.value &&
      !passwordError.value &&
      !confirmPasswordError.value &&
      hasMinLength.value &&
      hasUpperCase.value &&
      hasLowerCase.value &&
      hasNumber.value &&
      hasSpecialChar.value
    );
  }
});

async function handleSubmit() {
  if (!isFormValid.value) return;

  try {
    if (isLogin.value) {
      await signInWithEmailAndPassword(auth, email.value, password.value);
      router.push("/auth/investPage");
    } else {
      if (password.value !== confirmPassword.value) {
        alert("Les mots de passe ne correspondent pas.");
        return;
      }
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.value,
        password.value
      );
      const user = userCredential.user;

      // Ajout dans Firestore
      const db = getFirestore(getApp());
      await setDoc(doc(db, "users", user.uid), {
        fullname: fullname.value,
        email: email.value,
        createdAt: new Date(),
      });

      router.push("/auth/investPage");
    }
  } catch (error) {
    alert(error.message);
  }
}

async function loginWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    const db = getFirestore(getApp());
    await setDoc(
      doc(db, "users", user.uid),
      {
        fullname: user.displayName || "",
        email: user.email,
        createdAt: new Date(),
      },
      { merge: true }
    );

    router.push("/admin/dashboard");
  } catch (error) {
    alert(error.message);
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #0b132b;
  padding: 2rem;
}

.auth-box {
  background-color: #1c2541;
  padding: 2rem;
  border-radius: 12px;
  max-width: 400px;
  width: 100%;
  color: #f5f5f5;
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.15);
}

.auth-tabs {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.auth-tabs button {
  flex: 1;
  padding: 0.6rem;
  border: none;
  background: #333;
  color: #fff;
  font-weight: bold;
  font-size: 1rem;
  border-radius: 6px;
  cursor: pointer;
}

.auth-tabs button.active {
  background-color: #ffd700;
  color: #0b132b;
}

.auth-title {
  font-family: "Orbitron", sans-serif;
  color: #ffd700;
  text-align: center;
  margin-bottom: 0.5rem;
  font-size: 2rem;
}

.auth-subtitle {
  color: #cfcfcf;
  font-size: 0.95rem;
  text-align: center;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.2rem;
}

label {
  display: block;
  margin-bottom: 0.4rem;
  font-size: 0.9rem;
  color: #cfcfcf;
}

input {
  width: 100%;
  padding: 0.6rem;
  border-radius: 8px;
  border: none;
  background-color: #0b132b;
  color: #fff;
  font-size: 1rem;
}

.btn-primary {
  background-color: #ffd700;
  color: #0b132b;
  width: 100%;
  padding: 0.8rem;
  border: none;
  border-radius: 8px;
  font-family: "Orbitron", sans-serif;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(255, 215, 0, 0.2);
}

.btn-primary:hover {
  background-color: #ffd700;
  transform: translateY(-1px);
  box-shadow: 0 3px 6px rgba(255, 215, 0, 0.3);
}

.divider {
  text-align: center;
  margin: 1.5rem 0;
  color: #888;
  font-size: 0.8rem;
  position: relative;
}

.divider::before,
.divider::after {
  content: "";
  height: 1px;
  background: #333;
  width: 40%;
  position: absolute;
  top: 50%;
}

.divider::before {
  left: 0;
}

.divider::after {
  right: 0;
}

.btn-secondary {
  width: 100%;
  padding: 0.8rem;
  border-radius: 8px;
  background-color: #fff;
  color: #000;
  border: none;
  font-weight: 500;
  cursor: pointer;
  font-family: "Orbitron", sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 0.6rem;
}

.error-message {
  color: #ff4444;
  font-size: 0.8rem;
  margin-top: 0.3rem;
}

.btn-primary:disabled {
  background-color: #4a4a4a;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
  opacity: 0.7;
}

.password-requirements {
  font-size: 0.8rem;
  color: #cfcfcf;
  margin-top: 0.5rem;
  padding: 0.5rem;
  background-color: rgba(11, 19, 43, 0.5);
  border-radius: 6px;
}

.password-requirements ul {
  list-style: none;
  padding-left: 0.5rem;
  margin-top: 0.3rem;
}

.password-requirements li {
  margin: 0.2rem 0;
  color: #888;
  position: relative;
  padding-left: 1.2rem;
}

.password-requirements li::before {
  content: "×";
  position: absolute;
  left: 0;
  color: #ff4444;
}

.password-requirements li.valid {
  color: #4CAF50;
}

.password-requirements li.valid::before {
  content: "✓";
  color: #4CAF50;
}

.password-input-container {
  position: relative;
  display: flex;
  align-items: center;
}

.toggle-password {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  color: #cfcfcf;
  cursor: pointer;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toggle-password:hover {
  color: #ffd700;
}

.toggle-password i {
  font-size: 1.1rem;
}

.password-input-container input {
  padding-right: 40px;
}
</style>
