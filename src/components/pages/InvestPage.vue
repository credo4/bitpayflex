<template>
  <HeadNavbar />
  <section class="invest-overview">
    <div class="container">
      <div class="top-section-layout">
        <!-- Profil utilisateur -->
        <div class="profile-box">
          <div class="initials">
            {{
              user.fullname
                ? user.fullname.split(" ")[0][0] +
                  (user.fullname.split(" ")[1]
                    ? user.fullname.split(" ")[1][0]
                    : "")
                : ""
            }}
          </div>
          <p class="profile-name">{{ user.fullname }}</p>
          <p class="profile-email">{{ user.email }}</p>
          <button class="logout-btn" @click="handleLogout">Déconnexion</button>
        </div>

        <!-- Bienvenue + Illustration -->
        <div class="welcome-illustration-wrapper">
          <div class="welcome-section">
            <h2 class="welcome-title">
              Bienvenue,
              {{ user.fullname ? user.fullname.split(" ")[0] : "utilisateur" }}
            </h2>
            <p class="welcome-message">
              Des plans d'Epargne Bitcoin adaptés à vos objectifs que vous soyez
              débutant, Startup à revenus modérés ou une macro-entreprises.
            </p>
          </div>
          <!-- Illustration -->
          <div class="illustration">
            <img
              src="/src/assets/images/BTCgrowth.png"
              alt="Croissance Bitcoin"
            />
          </div>
        </div>
      </div>

      <!-- Avantages -->
      <div class="benefits">
        <h3>Pourquoi Choisir le Plan d'Epargne en Bitcoin chez BitPayFlex?</h3>
        <ul>
          <li>Résistance à l'inflation</li>
          <li>On vous envoie des rappels et conseils</li>
          <li>Vous gérez vos investissements vous-même</li>
        </ul>
      </div>

      <!-- Plans d'investissement -->
      <div class="plans">
        <div class="plan">
          <h4>PEB Débutant</h4>
          <p class="plan-description">
            Idéal pour les personnes débutant avec le Bitcoin, les novices et
            les particuliers souhaitant investir de petits montants.
          </p>
          <div class="plan-image-placeholder">
            <img src="../../assets/images/PEB Starter.png" alt="starter" />
          </div>
          <div class="plan-details">
            <ul>
              <li>Faible apport minimum</li>
              <li>Conditions flexibles</li>
              <li>Idéal pour les débutants</li>
            </ul>
            <p class="price">50$ / mois</p>
            <button
              class="btn plan-btn"
              @click="selectPlan('Plan Débutant', 50, 12)"
            >
              S'abonner à PEB Débutant
            </button>
          </div>
        </div>

        <div class="plan">
          <h4>PEB Intermédiaire</h4>
          <p class="plan-description">
            Adapté pour les startups et PME générant des revenus modérés.
          </p>
          <div class="plan-image-placeholder">
            <img src="../../assets/images/PEB Growing.png" alt="Growing" />
          </div>
          <div class="plan-details">
            <ul>
              <li>Rendements potentiels plus élevés</li>
              <li>Support dédié</li>
              <li>Suivi de portefeuille</li>
              <li>Droits à Ledger Wallet Offert</li>
            </ul>
            <p class="price">200$ / mois</p>
            <button
              class="btn plan-btn"
              @click="selectPlan('Plan Intermédiaire', 200, 24)"
            >
              S'abonner à PEB Intermédiaire
            </button>
          </div>
        </div>

        <div class="plan">
          <h4>PEB Baleine</h4>
          <p class="plan-description">
            Conçu pour les macro-entreprises, grandes sociétés et gouvernements
            souhaitant détenir des réserves en Bitcoin.
          </p>
          <div class="plan-image-placeholder">
            <img src="../../assets/images/PEB Whales.png" alt="Whales" />
          </div>
          <div class="plan-details">
            <ul>
              <li>Taux de rendement les plus élevés</li>
              <li>Conseils personnalisés</li>
              <li>Accès anticipé aux nouvelles fonctionnalités</li>
              <li>Droits à Ledger Wallet Offert</li>
            </ul>
            <p class="price">1000$ / mois</p>
            <button
              class="btn plan-btn"
              @click="selectPlan('Plan Baleine', 1000, 36)"
            >
              S'abonner à PEB Baleine
            </button>
          </div>
        </div>
      </div>

      <!-- Modal de confirmation -->
      <div v-if="selectedPlan !== null" class="modal">
        <div class="modal-content">
          <h3>Confirmer l'abonnement</h3>
          <p>
            Plan : <strong>{{ selectedPlan.name }}</strong>
          </p>
          <p>
            {{ selectedPlan.price }}$/mois pendant
            {{ selectedPlan.duration }} mois
          </p>

          <!-- Étape 1: Sélection de la méthode de paiement -->
          <div v-if="currentStep === 1">
            <h4>Méthode de paiement</h4>
            <div class="payment-methods">
              <label
                v-for="option in paymentOptions"
                :key="option.value"
                :class="{ selected: paymentMethod === option.value }"
              >
                <input
                  type="radio"
                  v-model="paymentMethod"
                  :value="option.value"
                />
                <span class="payment-icon">
                  <span
                    v-if="
                      option.value === 'MTN MoMo' ||
                      option.value === 'Moov Money' ||
                      option.value === 'Celtiis Cash'
                    "
                    >📞</span
                  >
                  <span v-else-if="option.value === 'BTC Lightning'">₿⚡</span>
                  <span v-else-if="option.value === 'BTC Onchain'">₿</span>
                </span>
                <span class="payment-label-text">{{ option.label }}</span>
              </label>
            </div>

            <div v-if="requiresPhone(paymentMethod)">
              <label>Numéro de téléphone</label>
              <input
                type="text"
                v-model="phoneNumber"
                placeholder="Entrez votre numéro"
              />
            </div>

            <div class="modal-actions">
              <button
                class="btn"
                @click="handlePaymentMethodChange"
                :disabled="requiresPhone(paymentMethod) && !phoneNumber"
              >
                Continuer et Payer
              </button>
              <button class="btn cancel" @click="closeModal">Annuler</button>
            </div>
          </div>

          <!-- Étape 2: Instructions de paiement -->
          <div v-if="currentStep === 2" class="payment-instructions">
            <div
              v-if="
                ['MTN MoMo', 'Moov Money', 'Celtiis Cash'].includes(
                  paymentMethod
                )
              "
              class="mobile-payment"
            >
              <p class="instruction-text">
                Veuillez envoyer le montant de {{ selectedPlan.price }}$
                converti en XOF sur le numéro
                <strong>{{ paymentDetails[paymentMethod].number }}</strong>
                enregistré sous
                <strong>{{ paymentDetails[paymentMethod].name }}</strong>
              </p>
              <div class="transaction-input">
                <label>ID de la transaction</label>
                <input
                  type="text"
                  v-model="transactionId"
                  placeholder="Entrez l'ID de la transaction"
                />
              </div>
            </div>

            <div v-else class="crypto-payment">
              <p class="instruction-text">
                Veuillez envoyer le montant de {{ selectedPlan.price }}$ en
                Bitcoin à l'adresse suivante :
              </p>
              <div class="address-container">
                <code class="crypto-address">{{
                  paymentDetails[paymentMethod].address
                }}</code>
                <button
                  class="copy-btn"
                  @click="copyAddress(paymentDetails[paymentMethod].address)"
                >
                  Copier
                </button>
              </div>
              <div class="transaction-input">
                <label>Hash de la transaction</label>
                <input
                  type="text"
                  v-model="transactionId"
                  placeholder="Entrez le hash de la transaction"
                />
              </div>
            </div>

            <div class="modal-actions">
              <button
                class="btn"
                @click="confirmSubscription"
                :disabled="
                  !transactionId ||
                  (requiresPhone(paymentMethod) && !phoneNumber)
                "
              >
                Continuer et Payer
              </button>
            </div>
            <div class="modal-actions cancel-action">
              <button class="btn cancel" @click="closeModal">Annuler</button>
            </div>
          </div>

          <!-- Étape 3: Message de succès -->
          <div v-if="currentStep === 3" class="success-message">
            {{ successMessage }}
            <div class="modal-actions">
              <button class="btn" @click="closeModal">Fermer</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <Footer />
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getAuth, signOut } from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  collection,
  addDoc,
} from "firebase/firestore";
import { getApp } from "firebase/app";
import HeadNavbar from "../HeadNavbar.vue";
import Footer from "../Footer.vue";
import { useRouter } from "vue-router";

const router = useRouter();

// Définition du type de plan en JavaScript
const Plan = {
  name: String,
  price: Number,
  duration: Number,
};

const user = ref({ fullname: "", email: "" });
const selectedPlan = ref(null);
const paymentMethod = ref("MTN MoMo");
const phoneNumber = ref("");
const transactionId = ref("");
const showPaymentInstructions = ref(false);
const showSuccessMessage = ref(false);
const successMessage = ref("");
const currentStep = ref(1); // 1: sélection méthode, 2: instructions paiement, 3: confirmation

const paymentOptions = [
  { label: "MTN MoMo", value: "MTN MoMo" },
  { label: "Moov Money", value: "Moov Money" },
  { label: "Celtiis Cash", value: "Celtiis Cash" },
  { label: "Bitcoin (Lightning)", value: "BTC Lightning" },
  { label: "Bitcoin (Onchain)", value: "BTC Onchain" },
];

const paymentDetails = {
  "MTN MoMo": {
    number: "0161758255",
    name: "Credo LABITE",
  },
  "Moov Money": {
    number: "0155628964",
    name: "Credo LABITE",
  },
  "Celtiis Cash": {
    number: "01415289654",
    name: "Credo LABITE",
  },
  "BTC Lightning": {
    address: "lnurl1dp68gurn8ghj7ampd3kx2ar0veekzar0wd5xjtnrdakj7tnhv4kxctttdehhwm30d3h82unvwqhkzmrsdphkuum9sf7v9x", // À remplacer par l'adresse Lightning réelle
    name: "Credo LABITE",
  },
  "BTC Onchain": {
    address: "bc1qjw8m2u47r8kcqhl57fh7jpnf2dws6nvxf4hgr0", // À remplacer par l'adresse Onchain réelle
    name: "Credo LABITE",
  },
};

function selectPlan(name, price, duration) {
  selectedPlan.value = {
    name: name,
    price: price,
    duration: duration,
  };
}

async function confirmSubscription() {
  if (!selectedPlan.value) return;

  const auth = getAuth();
  const currentUser = auth.currentUser;
  if (!currentUser) return;

  const db = getFirestore(getApp());

  try {
    // Créer l'enregistrement de paiement
    const paymentData = {
      userId: currentUser.uid,
      userName: user.value.fullname,
      userEmail: user.value.email,
      planName: selectedPlan.value.name,
      planPrice: selectedPlan.value.price,
      planDuration: selectedPlan.value.duration,
      paymentMethod: paymentMethod.value,
      phoneNumber: phoneNumber.value,
      transactionId: transactionId.value,
      status: "pending",
      createdAt: new Date(),
    };

    await addDoc(collection(db, "InvestPaiement"), paymentData);

    // Afficher le message de succès
    successMessage.value = `Merci d'avoir souscrit à l'abonnement ${selectedPlan.value.name}, veuillez vérifier dans votre boite mail pour la suite.`;
    currentStep.value = 3;

    // Réinitialiser le modal après 12 secondes
    setTimeout(() => {
      resetModal();
    }, 12000);
  } catch (error) {
    console.error("Erreur lors de l'enregistrement du paiement:", error);
    alert("Une erreur est survenue lors de l'enregistrement du paiement.");
  }
}

function handlePaymentMethodChange() {
  currentStep.value = 2;
  showPaymentInstructions.value = true;
  transactionId.value = "";
}

function resetModal() {
  selectedPlan.value = null;
  paymentMethod.value = "MTN MoMo";
  phoneNumber.value = "";
  transactionId.value = "";
  showPaymentInstructions.value = false;
  showSuccessMessage.value = false;
  successMessage.value = "";
  currentStep.value = 1;
}

function closeModal() {
  resetModal();
}

function requiresPhone(method) {
  return ["MTN MoMo", "Moov Money", "Celtiis Cash"].includes(method);
}

function copyAddress(address) {
  navigator.clipboard
    .writeText(address)
    .then(() => {
      alert("Adresse copiée dans le presse-papiers !");
    })
    .catch((err) => {
      console.error("Erreur lors de la copie:", err);
    });
}

async function handleLogout() {
  try {
    const auth = getAuth();
    await signOut(auth);
    router.push("/auth");
  } catch (error) {
    console.error("Erreur lors de la déconnexion:", error);
  }
}

onMounted(async () => {
  const auth = getAuth();
  const currentUser = auth.currentUser;
  if (currentUser) {
    const db = getFirestore(getApp());
    const userRef = doc(db, "users", currentUser.uid);
    const snapshot = await getDoc(userRef);
    if (snapshot.exists()) {
      const data = snapshot.data();
      user.value = {
        fullname: data.fullname ?? "",
        email: data.email ?? "",
      };
    }
  }
});
</script>

<style scoped>
.invest-overview {
  padding: 2rem;
  background-color: #0b132b;
  color: #f5f5f5;
  min-height: calc(100vh - 120px);
  position: relative;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
}

.top-section-layout {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  margin-bottom: 3rem;
}

.profile-box {
  background-color: #1c2541;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: auto;
  flex-shrink: 0;
  border: 1px solid #ffd70044;
}

.initials {
  width: 60px;
  height: 60px;
  background-color: #0b132b;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #ffd700;
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 0.8rem;
}

.profile-name {
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 0.3rem;
  color: #f5f5f5;
}

.profile-email {
  font-size: 0.9rem;
  color: #cfcfcf;
}

.welcome-illustration-wrapper {
  flex-grow: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.welcome-section {
  flex-grow: 1;
  margin-right: 2rem;
}

.welcome-title {
  color: #f5f5f5;
  font-size: 2rem;
  margin-top: 0;
  margin-bottom: 1rem;
}

.welcome-message {
  color: #cfcfcf;
  font-size: 0.9rem;
  line-height: 1.6;
}

.illustration {
  width: 300px;
  flex-shrink: 0;
}

.illustration img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.benefits {
  background-color: #1c2541;
  border-radius: 12px;
  padding: 2rem;
  margin-top: 2rem;
  border: 1px solid #ffd70044;
}

.benefits h3 {
  color: #ffd700;
  margin-top: 0;
  margin-bottom: 1.5rem;
  font-size: 1.2rem;
}

.benefits ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.benefits ul li {
  color: #f5f5f5;
  margin-bottom: 0.8rem;
  position: relative;
  padding-left: 25px;
  font-size: 0.9rem;
}

.benefits ul li::before {
  content: "✔";
  color: #ffd700;
  position: absolute;
  left: 0;
  top: 0;
}

.plans {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 3rem;
  flex-wrap: wrap;
}

.plan {
  background-color: #1c2541;
  border-radius: 12px;
  padding: 2rem;
  width: 300px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid #1c2541;
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
}

.plan:hover {
  border-color: #ffd700;
  box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
  transform: translateY(-5px);
}

.plan h4 {
  color: #ffd700;
  font-size: 1.3rem;
  margin-top: 0;
  margin-bottom: 1rem;
}

.plan-description {
  color: #cfcfcf;
  font-size: 0.85rem;
  margin-bottom: 1.5rem;
  flex-grow: 1;
}

.plan-image-placeholder {
  width: 100%;
  height: 180px;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  background-color: transparent;
  color: transparent;
  font-size: 0;
}

.plan-image-placeholder img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

.plan-details {
  width: 100%;
}

.plan-details ul {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem 0;
  text-align: left;
}

.plan-details ul li {
  color: #f5f5f5;
  margin-bottom: 0.8rem;
  position: relative;
  padding-left: 25px;
  font-size: 0.85rem;
}

.plan-details ul li::before {
  content: "✔";
  color: #ffd700;
  position: absolute;
  left: 0;
  top: 0;
}

.price {
  color: #ffd700;
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
}

.plan-btn {
  width: 100%;
  background-color: #ffd700;
  color: #000;
  font-weight: bold;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-family: "Orbitron", sans-serif;
  text-transform: uppercase;
  transition: 0.3s ease;
}

.plan-btn:hover {
  background-color: #ffc300;
  box-shadow: 0 0 8px #ffc300;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: #1c2541;
  color: #f5f5f5;
  padding: 1.2rem;
  border-radius: 12px;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
}

.modal-content h3 {
  font-size: 1rem;
  margin-bottom: 0.8rem;
  color: #ffd700;
}

.modal-content p {
  font-size: 0.8rem;
  margin-bottom: 0.6rem;
}

.modal-content p strong {
  font-weight: 600;
  color: #ffd700;
}

.modal-content h4 {
  font-size: 0.9rem;
  font-weight: 600;
  color: #ffd700;
  margin: 0.8rem 0 0.6rem 0;
}

.payment-methods {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 0.8rem;
}

.payment-methods label {
  background-color: #0b132b;
  border: 1px solid #1c2541;
  border-radius: 8px;
  padding: 0.8rem;
  flex: 1 1 calc(50% - 0.8rem);
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: border-color 0.3s ease, background-color 0.3s ease;
}

.payment-methods label:hover {
  border-color: #ffd70088;
}

.payment-methods label.selected {
  border-color: #ffd700;
  background-color: #1c2541;
}

.payment-methods input[type="radio"] {
  margin-right: 0.5rem;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  border: 2px solid #cfcfcf;
  border-radius: 50%;
  outline: none;
  cursor: pointer;
  position: relative;
  flex-shrink: 0;
}

.payment-methods input[type="radio"]:checked {
  border-color: #ffd700;
}

.payment-methods input[type="radio"]:checked::before {
  content: "";
  width: 8px;
  height: 8px;
  background-color: #ffd700;
  border-radius: 50%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.payment-icon {
  margin-right: 0.8rem;
  font-size: 1.4rem;
  color: #ffd700;
}

.payment-label-text {
  flex-grow: 1;
  font-size: 0.85rem;
}

.transaction-input {
  margin-top: 0.8rem;
}

.transaction-input label {
  display: block;
  color: #cfcfcf;
  margin-bottom: 0.4rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.transaction-input input {
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #2e3a59;
  border-radius: 8px;
  background-color: #0b132b;
  color: #f5f5f5;
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.5px;
}

.transaction-input input:focus {
  border-color: #ffd700;
  outline: none;
  box-shadow: 0 0 0 2px rgba(255, 215, 0, 0.2);
}

.modal-actions {
  margin-top: 0.8rem;
  display: flex;
  justify-content: center;
  gap: 0.8rem;
}

.cancel-action {
  margin-top: 0.5rem;
  border-top: 1px solid #ffd70044;
  padding-top: 1rem;
}

.cancel {
  background: transparent;
  border: 1px solid #ffd700;
  color: #ffd700;
}

.cancel:hover {
  background: rgba(255, 215, 0, 0.1);
}

.payment-instructions {
  margin-top: 1.5rem;
  padding: 1rem;
  background-color: #0b132b;
  border-radius: 8px;
  border: 1px solid #ffd70044;
}

.instruction-text {
  color: #f5f5f5;
  margin-bottom: 1rem;
  line-height: 1.5;
  font-size: 0.85rem;
}

.address-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1rem 0;
  padding: 1rem;
  background-color: #0b132b;
  border-radius: 8px;
  border: 1px solid #ffd70044;
}

.crypto-address {
  flex-grow: 1;
  color: #ffd700;
  font-family: monospace;
  word-break: break-all;
  font-size: 0.8rem;
}

.copy-btn {
  background-color: #ffd700;
  color: #000;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s ease;
  font-size: 0.85rem;
}

.copy-btn:hover {
  background-color: #ffc300;
}

.success-message {
  margin-top: 1rem;
  padding: 1rem;
  background-color: #1c2541;
  border: 1px solid #ffd700;
  border-radius: 8px;
  color: #ffd700;
  text-align: center;
  font-size: 0.85rem;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.logout-btn {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background-color: transparent;
  border: 1px solid #ffd700;
  color: #ffd700;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background-color: rgba(255, 215, 0, 0.1);
}

@media (max-width: 992px) {
  .top-section-layout {
    flex-direction: column;
    align-items: center;
  }

  .profile-box {
    width: 90%;
    max-width: 300px;
    margin-bottom: 2rem;
  }

  .welcome-illustration-wrapper {
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

  .welcome-section {
    margin-right: 0;
    text-align: center;
  }

  .illustration {
    width: 90%;
    max-width: 400px;
    margin-top: 2rem;
  }

  .welcome-title {
    font-size: 1.8rem;
  }

  .welcome-message {
    font-size: 0.85rem;
  }
}

@media (max-width: 768px) {
  .plans {
    flex-direction: column;
    align-items: center;
  }

  .plan {
    width: 90%;
    max-width: 350px;
  }

  .modal-content {
    width: 95%;
    max-width: 400px;
    margin: 1rem;
    padding: 1rem;
  }

  .modal-content h3 {
    font-size: 0.95rem;
    margin-bottom: 0.6rem;
  }

  .modal-content p {
    font-size: 0.75rem;
    margin-bottom: 0.5rem;
  }

  .modal-content p strong {
    font-size: 0.8rem;
  }

  .modal-content h4 {
    font-size: 0.85rem;
  }

  .payment-methods label {
    padding: 0.6rem;
  }

  .transaction-input label {
    font-size: 0.7rem;
  }

  .transaction-input input {
    padding: 0.7rem;
    font-size: 0.85rem;
  }

  .address-container {
    flex-direction: column;
    gap: 0.8rem;
    padding: 0.8rem;
  }

  .crypto-address {
    font-size: 0.75rem;
    padding: 0.5rem;
    background: rgba(255, 215, 0, 0.1);
    border-radius: 4px;
  }

  .copy-btn {
    width: 100%;
    padding: 0.8rem;
  }

  .success-message {
    font-size: 0.8rem;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .modal-content {
    width: 90%;
    max-width: 400px;
    padding: 1.5rem;
  }

  .payment-methods {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .payment-methods label {
    padding: 1rem;
  }

  .modal-actions {
    gap: 1rem;
  }

  .modal-actions button {
    padding: 1rem;
  }
}

.modal-content {
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: #ffd700 #1c2541;
}

.modal-content::-webkit-scrollbar {
  width: 6px;
}

.modal-content::-webkit-scrollbar-track {
  background: #1c2541;
}

.modal-content::-webkit-scrollbar-thumb {
  background-color: #ffd700;
  border-radius: 3px;
}
</style>
