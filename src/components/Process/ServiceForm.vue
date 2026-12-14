<template>
  <div class="btc-form-centered">
    <div class="btc-form">
      <h2 class="form-title">Paiement de service</h2>
      <p class="form-subtitle">
        Entrez vos informations et le montant de votre Souscription de Service.
      </p>

      <!-- Type de service -->
      <div class="form-group">
        <label>Type de service</label>
        <div class="radio-group">
          <label class="radio-label">
            <input
              type="radio"
              value="recharge"
              v-model="form.typeService"
              required
            />
            Recharge GSM
          </label>
          <label class="radio-label">
            <input
              type="radio"
              value="abonnement"
              v-model="form.typeService"
              required
            />
            Abonnement
          </label>
        </div>
      </div>

      <!-- Pays -->
      <div class="form-group">
        <label>Pays</label>
        <select v-model="form.pays" required>
          <option disabled value="">Sélectionner votre pays</option>
          <option>Bénin</option>
          <option>Togo</option>
          <option>Côte d'Ivoire</option>
        </select>
      </div>

      <!-- Fournisseur de service -->
      <div class="form-group">
        <label>Fournisseur de service</label>
        <select v-model="form.fournisseur" required>
          <option disabled value="">Sélectionner votre service</option>
          <option v-if="form.typeService === 'recharge'">Unité</option>
          <option v-if="form.typeService === 'recharge'">Forfait Appel</option>
          <option v-if="form.typeService === 'recharge'">
            Forfait Internet
          </option>
          <option v-if="form.typeService === 'abonnement'">Netflix</option>
          <option v-if="form.typeService === 'abonnement'">Canal+</option>
        </select>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Prénom</label>
          <input
            type="text"
            v-model="form.prenom"
            placeholder="Jack"
            required
            @input="validatePrenom"
            :class="{ error: prenomError }"
          />
          <span v-if="prenomError" class="error-message">{{
            prenomError
          }}</span>
        </div>
        <div class="form-group">
          <label>Nom</label>
          <input
            type="text"
            v-model="form.nom"
            placeholder="Dorsey"
            required
            @input="validateNom"
            :class="{ error: nomError }"
          />
          <span v-if="nomError" class="error-message">{{ nomError }}</span>
        </div>
      </div>

      <div class="form-group">
        <label>Adresse E-mail</label>
        <input
          type="email"
          v-model="form.email"
          placeholder="jackdorsey1990@gmail.com"
          required
          @input="validateEmail"
          :class="{ error: emailError }"
        />
        <span v-if="emailError" class="error-message">{{ emailError }}</span>
      </div>

      <div class="form-group">
        <label>
          {{
            form.typeService === "recharge"
              ? "Numéro mobile de réception"
              : "Numéro de compte/ID"
          }}
        </label>
        <input
          type="text"
          v-model="form.identifiant"
          :placeholder="
            form.typeService === 'recharge'
              ? 'Numéro mobile de réception'
              : 'Numéro de compte/ID'
          "
          required
          @input="validateIdentifiant"
          :class="{ error: identifiantError.value }"
        />
        <span v-if="identifiantError.value" class="error-message">{{
          identifiantError.value
        }}</span>
      </div>

      <div class="form-group">
        <label>Montant</label>
        <input
          type="number"
          v-model="form.montant"
          placeholder="Entrez le montant"
          required
        />
        <div v-if="satoshi !== null" class="satoshi-info">
          ≈ {{ satoshi.toLocaleString() }} sats
        </div>
      </div>

      <div class="form-group">
        <label>Devise</label>
        <select v-model="form.devise" required>
          <option disabled value="">Sélectionner votre dévise</option>
          <option>XOF</option>
          <option>USD</option>
          <option>EUR</option>
        </select>
      </div>

      <div class="form-group">
        <label>Méthode de payement (BTC)</label>
        <div class="radio-group">
          <label class="radio-label">
            <input
              type="radio"
              value="lightning"
              v-model="form.methode"
              required
            />
            Lightning
          </label>
          <label class="radio-label">
            <input
              type="radio"
              value="onchain"
              v-model="form.methode"
              required
            />
            Onchain
          </label>
        </div>
      </div>

      <div class="form-group">
        <button class="submit-btn" :disabled="!isFormValid" @click="submitForm">
          Continuer
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, ref } from "vue";
import { calculateSats } from "../services/btcRates.js";

const props = defineProps({
  btcRate: { type: Object, required: true },
});
const emit = defineEmits(["submit"]);

const form = reactive({
  typeService: "recharge",
  pays: "",
  fournisseur: "",
  prenom: "",
  nom: "",
  email: "",
  identifiant: "",
  montant: "",
  devise: "XOF",
  methode: "",
});

const prenomError = ref("");
const nomError = ref("");
const emailError = ref("");
const identifiantError = reactive({ value: "", touched: false });

const validatePrenom = () => {
  const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
  if (!form.prenom) {
    prenomError.value = "Le prénom est requis";
  } else if (!nameRegex.test(form.prenom)) {
    prenomError.value = "Le prénom ne doit contenir que des lettres";
  } else {
    prenomError.value = "";
  }
};

const validateNom = () => {
  const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
  if (!form.nom) {
    nomError.value = "Le nom est requis";
  } else if (!nameRegex.test(form.nom)) {
    nomError.value = "Le nom ne doit contenir que des lettres";
  } else {
    nomError.value = "";
  }
};

const validateEmail = () => {
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  if (!form.email) {
    emailError.value = "L'email est requis";
  } else if (!emailRegex.test(form.email)) {
    emailError.value = "Veuillez entrer une adresse email valide";
  } else {
    emailError.value = "";
  }
};

const validateIdentifiant = () => {
  identifiantError.touched = true;
  if (form.typeService === "recharge") {
    const phoneRegex = /^\d{10}$/;
    if (!form.identifiant) {
      identifiantError.value = "Le numéro est requis";
    } else if (!phoneRegex.test(form.identifiant)) {
      identifiantError.value = "Le numéro doit contenir exactement 10 chiffres";
    } else {
      identifiantError.value = "";
    }
  } else {
    if (!form.identifiant) {
      identifiantError.value = "L'identifiant est requis";
    } else {
      identifiantError.value = "";
    }
  }
};

const satoshi = computed(() => {
  if (!form.montant || !form.devise) return null;
  return calculateSats(form.montant, form.devise);
});

const isFormValid = computed(() => {
  return (
    form.typeService &&
    form.pays &&
    form.fournisseur &&
    form.prenom &&
    form.nom &&
    form.email &&
    form.identifiant &&
    form.montant &&
    form.devise &&
    form.methode &&
    !prenomError.value &&
    !nomError.value &&
    !emailError.value &&
    !identifiantError.value
  );
});

function submitForm() {
  // Valider tous les champs
  validatePrenom();
  validateNom();
  validateEmail();
  validateIdentifiant();

  if (!isFormValid.value) return;

  emit("submit", {
    serviceType: form.typeService === "recharge" ? "Recharge" : "Abonnement",
    country: form.pays,
    serviceProvider: form.fournisseur,
    firstname: form.prenom,
    lastname: form.nom,
    email: form.email,
    accountNumber: form.identifiant,
    amount: form.montant,
    currency: form.devise,
    blockchainNetwork: form.methode === "lightning" ? "Lightning" : "Onchain",
  });
}
</script>

<style scoped>
.btc-form-centered {
  max-width: 600px;
  width: 100%;
  padding: 2rem 1.2rem;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bleu-profond);
  border-radius: 15px;
  box-shadow: 0 2px 16px 0 rgba(0, 0, 0, 0.08);
}

.btc-form {
  background-color: var(--bleu-profond);
}

.form-title {
  font-family: "Orbitron", sans-serif;
  font-size: 24px;
  color: var(--or-vif);
  margin-bottom: 0.5rem;
  text-align: center;
}

.form-subtitle {
  color: var(--gris-clair);
  margin-bottom: 1.5rem;
  text-align: center;
}

.form-group {
  margin-bottom: 1.2rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.4rem;
  font-weight: bold;
  font-size: 1rem;
}

input,
select {
  width: 100%;
  max-width: 100%;
  padding: 0.55rem 0.8rem;
  border-radius: 6px;
  border: none;
  font-size: 1rem;
  background-color: #0b132b;
  color: #f5f5f5;
  box-sizing: border-box;
}

.form-row {
  display: flex;
  gap: 1rem;
}

.form-row .form-group {
  flex: 1;
  margin-bottom: 0;
}

.radio-group {
  display: flex;
  gap: 2rem;
  margin-top: 0.5rem;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 500;
  color: var(--blanc-casse);
}

.submit-btn {
  width: 100%;
  padding: 0.8rem;
  background-color: var(--or-vif);
  color: var(--bleu-nuit);
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  text-transform: uppercase;
  border: none;
  font-size: 1.05rem;
  margin-top: 0.5rem;
}

.satoshi-info {
  color: var(--or-vif);
  font-size: 0.98rem;
  margin-top: 0.2rem;
  font-weight: 500;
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
