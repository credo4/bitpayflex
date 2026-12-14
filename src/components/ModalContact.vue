<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
    <div class="modal-content">
      <button class="close-button" @click="closeModal">×</button>

      <div class="logo-container">
        <h2 class="logo-title">BitPay<span class="logo-accent">Flex</span></h2>
        <span class="mingcute--flash-line"></span>
      </div>

      <h3 class="form-title">Contactez notre équipe</h3>

      <form @submit.prevent="submitForm" class="bitpay-form">
        <div class="form-group">
          <label for="lastname">Nom</label>
          <input
            id="lastname"
            v-model="form.lastname"
            type="text"
            required
            placeholder="Votre nom"
            @input="validateLastname"
            :class="{ error: lastnameError }"
          />
          <span v-if="lastnameError" class="error-message">{{
            lastnameError
          }}</span>
        </div>

        <div class="form-group">
          <label for="firstname">Prénom</label>
          <input
            id="firstname"
            v-model="form.firstname"
            type="text"
            required
            placeholder="Votre prénom"
            @input="validateFirstname"
            :class="{ error: firstnameError }"
          />
          <span v-if="firstnameError" class="error-message">{{
            firstnameError
          }}</span>
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            placeholder="votre@email.com"
            @input="validateEmail"
            :class="{ error: emailError }"
          />
          <span v-if="emailError" class="error-message">{{ emailError }}</span>
        </div>

        <div class="form-group">
          <label for="message">Votre message</label>
          <textarea
            id="message"
            v-model="form.message"
            required
            placeholder="Décrivez votre demande..."
            rows="4"
            :class="{ error: messageError }"
          ></textarea>
          <span v-if="messageError" class="error-message">{{
            messageError
          }}</span>
        </div>

        <button
          type="submit"
          class="submit-button"
          :disabled="isSubmitting || !isFormValid"
        >
          <span v-if="!isSubmitting">Envoyer le message</span>
          <span v-else class="loading-spinner"></span>
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { getApp } from "firebase/app";
import { db } from "../firebase";
import { useToast } from "vue-toastification";

export default {
  data() {
    return {
      isOpen: false,
      isSubmitting: false,
      form: {
        lastname: "",
        firstname: "",
        email: "",
        message: "",
      },
      lastnameError: "",
      firstnameError: "",
      emailError: "",
      messageError: "",
    };
  },
  computed: {
    isFormValid() {
      return (
        !this.lastnameError &&
        !this.firstnameError &&
        !this.emailError &&
        !this.messageError &&
        this.form.lastname &&
        this.form.firstname &&
        this.form.email &&
        this.form.message
      );
    },
  },
  setup() {
    const toast = useToast();
    return { toast };
  },
  methods: {
    validateLastname() {
      const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
      if (!this.form.lastname) {
        this.lastnameError = "Le nom est requis";
      } else if (!nameRegex.test(this.form.lastname)) {
        this.lastnameError = "Le nom ne doit contenir que des lettres";
      } else {
        this.lastnameError = "";
      }
    },
    validateFirstname() {
      const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
      if (!this.form.firstname) {
        this.firstnameError = "Le prénom est requis";
      } else if (!nameRegex.test(this.form.firstname)) {
        this.firstnameError = "Le prénom ne doit contenir que des lettres";
      } else {
        this.firstnameError = "";
      }
    },
    validateEmail() {
      const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
      if (!this.form.email) {
        this.emailError = "L'email est requis";
      } else if (!emailRegex.test(this.form.email)) {
        this.emailError = "Veuillez entrer une adresse email valide";
      } else {
        this.emailError = "";
      }
    },
    openModal() {
      this.isOpen = true;
      document.body.style.overflow = "hidden";
    },
    closeModal() {
      this.isOpen = false;
      document.body.style.overflow = "auto";
      this.resetForm();
    },
    async submitForm() {
      if (!this.isFormValid) return;

      this.isSubmitting = true;

      try {
        const db = getFirestore(getApp());

        await addDoc(collection(db, "contacts"), {
          lastname: this.form.lastname,
          firstname: this.form.firstname,
          email: this.form.email,
          message: this.form.message,
          status: "new",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        this.toast.success(
          "Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.",
          {
            timeout: 5000,
            closeOnClick: false,
            pauseOnFocusLoss: false,
          }
        );

        setTimeout(() => {
          this.closeModal();
          this.resetForm();
        }, 2000);
      } catch (error) {
        console.error("Erreur lors de l'envoi:", error);
        this.toast.error(
          "Une erreur est survenue lors de l'envoi de votre message. Veuillez réessayer.",
          {
            timeout: 5000,
          }
        );
      } finally {
        this.isSubmitting = false;
      }
    },
    resetForm() {
      this.form = {
        lastname: "",
        firstname: "",
        email: "",
        message: "",
      };
      this.lastnameError = "";
      this.firstnameError = "";
      this.emailError = "";
      this.messageError = "";
    },
  },
};
</script>

<style scoped>
/* Styles conformes à la charte graphique BitPayFlex */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(11, 19, 43, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: #1c2541;
  padding: 2.5rem;
  border-radius: 16px;
  max-width: 500px;
  width: 90%;
  position: relative;
  border: 1px solid rgba(207, 207, 207, 0.1);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.close-button {
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: #cfcfcf;
  transition: color 0.3s;
}

.close-button:hover {
  color: #ffd700;
}

.logo-container {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  position: relative;
}

.logo-title {
  font-family: "Orbitron", sans-serif;
  font-weight: bold;
  font-size: 2.2rem;
  color: #f5f5f5;
  margin: 0;
  letter-spacing: 1px;
}

.logo-accent {
  color: #ffd700;
}
.mingcute--flash-line {
  display: inline-block;
  width: 24px;
  height: 24px;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z'/%3E%3Cpath fill='%23ffd700' d='M13.232 1.36c.632-.758 1.863-.24 1.763.742L14.289 9H20a1 1 0 0 1 .768 1.64l-10 12c-.632.758-1.863.24-1.763-.742L9.711 15H4a1 1 0 0 1-.768-1.64zM6.135 13h5.348a.4.4 0 0 1 .398.44l-.553 5.405L17.865 11h-5.348a.4.4 0 0 1-.398-.44l.553-5.404z'/%3E%3C/g%3E%3C/svg%3E");
}

.form-title {
  font-family: "Orbitron", sans-serif;
  font-weight: 500;
  font-size: 1.5rem;
  color: #f5f5f5;
  text-align: center;
  margin-bottom: 2rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.bitpay-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-family: "source code pro", monospace;
  font-size: 0.9rem;
  color: #cfcfcf;
  font-weight: 400;
}

input,
textarea {
  background: rgba(11, 19, 43, 0.5);
  border: 1px solid #1c2541;
  border-radius: 10px;
  padding: 12px 16px;
  font-family: "Roboto", sans-serif;
  font-size: 1rem;
  color: #f5f5f5;
  transition: all 0.3s;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #ffd700;
  box-shadow: 0 0 0 2px rgba(255, 215, 0, 0.2);
}

input::placeholder,
textarea::placeholder {
  color: #cfcfcf;
  opacity: 0.7;
}

.submit-button {
  background-color: #ffd700;
  color: #0b132b;
  border: none;
  border-radius: 12px;
  padding: 14px 24px;
  font-family: "Orbitron", sans-serif;
  font-weight: 500;
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 48px;
}

.submit-button:hover:not(:disabled) {
  background-color: #ffc300;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 195, 0, 0.3);
}

.submit-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(11, 19, 43, 0.2);
  border-top-color: #0b132b;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Styles pour tablette */
@media (max-width: 1024px) {
  .modal-content {
    max-width: 90%;
    padding: 2rem;
  }
}

/* Styles pour mobile */
@media (max-width: 600px) {
  .modal-content {
    padding: 1.5rem;
    max-height: 90vh;
    overflow-y: auto;
    margin: 10px;
    width: calc(100% - 20px);
  }

  .logo-title {
    font-size: 1.8rem;
  }

  .form-title {
    font-size: 1.2rem;
  }

  .close-button {
    position: sticky;
    top: 0;
    right: 0;
    padding: 5px;
    margin: -5px;
    z-index: 1;
    float: right;
  }

  .form-group {
    gap: 0.3rem;
  }

  input,
  textarea {
    padding: 10px 14px;
  }

  .submit-button {
    padding: 12px 20px;
    height: 44px;
  }
}

.error {
  border-color: #ff4444 !important;
  box-shadow: 0 0 0 2px rgba(255, 68, 68, 0.2) !important;
}

.error-message {
  color: #ff4444;
  font-size: 0.8rem;
  margin-top: 0.2rem;
  font-family: "source code pro", monospace;
}
</style>
