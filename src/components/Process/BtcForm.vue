<template>
  <div class="btc-form">
    <h2 class="form-title">Achetez/Vendez du BTC</h2>
    <p class="form-subtitle">
      Entrez vos informations et le montant que vous souhaitez échanger.
    </p>

    <!-- Choix de transaction -->
    <div class="form-group">
      <label>Type de transaction</label>
      <div class="radio-group">
        <label>
          <input
            type="radio"
            value="achat"
            v-model="form.transactionType"
            required
          />
          Achetez de BTC
        </label>
        <label>
          <input
            type="radio"
            value="vente"
            v-model="form.transactionType"
            required
          />
          Vendre de BTC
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

    <!-- Réseau GSM -->
    <div class="form-group">
      <label>Réseau GSM</label>
      <select v-model="form.reseau" required>
        <option disabled value="">Sélectionner votre Réseau</option>
        <option>MTN Money</option>
        <option>Moov Money</option>
        <option>Celtis Cash</option>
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
        <span v-if="prenomError" class="error-message">{{ prenomError }}</span>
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
        placeholder="satoshinakamoto@gmail.com"
        required
        @input="validateEmail"
        :class="{ error: emailError }"
      />
      <span v-if="emailError" class="error-message">{{ emailError }}</span>
    </div>

    <div v-if="form.transactionType === 'vente'" class="form-group">
      <label>Numéro Mobile Money (pour recevoir les XOF)</label>
      <input
        type="text"
        v-model="form.numeroReception"
        placeholder="Ex: 2290161758255"
        required
        @input="validateNumeroReception"
        :class="{ error: numeroReceptionError }"
      />
      <span
        v-if="
          numeroReceptionError.value && numeroReceptionError.value !== 'default'
        "
        class="error-message"
        >{{ numeroReceptionError.value }}</span
      >
    </div>

    <div class="form-group">
      <label>Montant</label>
      <input
        type="number"
        v-model.number="form.montant"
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
        <option>XOF</option>
        <option>USD</option>
        <option>EUR</option>
      </select>
    </div>

    <div class="form-group">
      <label>Méthode de payement (BTC)</label>
      <div class="radio-group">
        <label>
          <input
            type="radio"
            value="lightning"
            v-model="form.blockchain"
            required
          />
          Lightning
        </label>
        <label>
          <input
            type="radio"
            value="onchain"
            v-model="form.blockchain"
            required
          />
          Onchain
        </label>
      </div>
    </div>

    <!-- Bouton -->
    <div class="form-group">
      <button class="submit-btn" :disabled="!isFormValid" @click="submitForm">
        Continuer
      </button>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, ref, watch } from "vue";
import { calculateSats } from "../services/btcRates.js";

const props = defineProps({
  btcRate: { type: Object, required: true },
});
const emit = defineEmits(["submit"]);

const form = reactive({
  transactionType: "achat",
  pays: "",
  reseau: "",
  prenom: "",
  nom: "",
  email: "",
  numeroReception: "",
  montant: "",
  devise: "XOF",
  blockchain: "",
});

const prenomError = ref("");
const nomError = ref("");
const emailError = ref("");
const numeroReceptionError = reactive({ value: "", touched: false });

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

const validateNumeroReception = () => {
  numeroReceptionError.touched = true;
  const phoneRegex = /^\d{10}$/;
  if (!form.numeroReception) {
    numeroReceptionError.value = "Le numéro est requis";
  } else if (!phoneRegex.test(form.numeroReception)) {
    numeroReceptionError.value =
      "Le numéro doit contenir exactement 10 chiffres";
  } else {
    numeroReceptionError.value = "";
  }
};

const satoshi = computed(() => {
  if (!form.montant || !form.devise) return null;
  return calculateSats(form.montant, form.devise);
});

const isFormValid = computed(() => {
  return (
    form.transactionType &&
    form.pays &&
    form.reseau &&
    form.prenom &&
    form.nom &&
    form.email &&
    form.montant &&
    form.devise &&
    form.blockchain &&
    !prenomError.value &&
    !nomError.value &&
    !emailError.value &&
    (form.transactionType !== "vente" ||
      (form.numeroReception && !numeroReceptionError.value))
  );
});

const shouldShowError = computed(() => {
  return (
    numeroReceptionError.value &&
    numeroReceptionError.value !== '{"value":"","touched":false}'
  );
});

function submitForm() {
  // Valider tous les champs
  validatePrenom();
  validateNom();
  validateEmail();
  if (form.transactionType === "vente") {
    validateNumeroReception();
  }

  if (!isFormValid.value) return;

  emit("submit", {
    transactionType: form.transactionType === "achat" ? "Achat" : "Vente",
    pays: form.pays,
    mobileNetwork: form.reseau,
    firstname: form.prenom,
    lastname: form.nom,
    email: form.email,
    amount: form.montant,
    currency: form.devise,
    blockchainNetwork: form.blockchain,
    numeroReception: form.numeroReception,
  });
}
</script>

<style scoped>
.btc-form {
  max-width: 600px;
  margin: auto;
  padding: 2rem;
  background-color: var(--bleu-profond);
  border-radius: 15px;
}

.form-title {
  font-family: "Orbitron", sans-serif;
  font-size: 24px;
  color: var(--or-vif);
  margin-bottom: 0.5rem;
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
  padding: 0.6rem;
  border-radius: 6px;
  border: none;
  font-size: 1rem;
  background-color: #0b132b;
  color: #f5f5f5;
}

.form-row {
  display: flex;
  gap: 1rem;
}

.radio-group {
  display: flex;
  gap: 2rem;
  margin-top: 0.5rem;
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
