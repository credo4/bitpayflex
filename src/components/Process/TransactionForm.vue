<template>
  <HeadNavbar />
  <div class="transaction-container">
    <div class="intro-text">
      <h1 class="intro-title">
        Bienvenu à <span class="highlight">BitPayFlex</span>
      </h1>
      <p class="intro-description">
        Achetez et vendez facilement du Bitcoin (Lightning & Onchain), payez des
        services et explorez des opportunités d'investissement.
      </p>
    </div>

    <div class="tab-selector" v-if="!showInvoice">
      <button
        :class="{ active: activeTab === 'btc' }"
        @click="selectTab('btc')"
      >
        Achat / Vente BTC
      </button>
      <button
        :class="{ active: activeTab === 'service' }"
        @click="selectTab('service')"
      >
        Paiement de Service
      </button>
    </div>

    <!-- Formulaires affichés seulement si showInvoice est false -->
    <BtcForm
      v-if="activeTab === 'btc' && !showInvoice"
      :btcRate="btcRate"
      @submit="handleBtcSubmit"
    />
    <ServiceForm
      v-if="activeTab === 'service' && !showInvoice"
      :btcRate="btcRate"
      @submit="handleServiceSubmit"
    />

    <!-- Facture BTC -->
    <div v-if="showInvoice && activeTab === 'btc'" class="invoice-preview">
      <h2>Facture BTC</h2>
      <div class="payment-instructions">
        <p v-if="formData.transactionType === 'Achat'">
          Veuillez déposer
          <strong>{{ formData.amount }} {{ formData.currency }}</strong> via
          <strong>
            {{
              formData.phone
                ? formData.phone
                : "0161758255 / 0155XXXXXX / 0141XXXXXX"
            }}
          </strong>
          :
        </p>
        <p v-else>
          Veuillez déposer
          <strong>
            <!-- Affiche le montant en BTC ou en sats selon le réseau -->
            <template v-if="formData.blockchainNetwork === 'Lightning'">
              {{ sats }} sats
            </template>
            <template v-else>
              {{ (sats / 100000000).toFixed(8) }} BTC
            </template>
          </strong>
          via l'adresse :
        </p>
        <p>- Type: {{ formData.transactionType }}</p>
        <p>
          - Montant: {{ formData.amount }} {{ formData.currency }} (~{{ sats }}
          sats)
        </p>
        <p>- Réseau Mobile: {{ formData.mobileNetwork }}</p>
        <p>- Réseau BTC: {{ formData.blockchainNetwork }}</p>
        <p>
          - Utilisateur: {{ formData.firstname }} {{ formData.lastname }} ({{
            formData.email
          }})
        </p>
      </div>
      <!-- Adresse de réception BTC pour la vente (copiable) -->
      <div class="btc-address" v-if="formData.transactionType === 'Vente'">
        <label>Adresse BTC de réception</label>
        <div style="display: flex; gap: 8px">
          <input
            type="text"
            :value="btcReceptionAddress"
            readonly
            style="flex: 1"
            id="btcReceptionInput"
          />
          <button
            type="button"
            @click="copyBtcReceptionAddress"
            style="
              padding: 8px 12px;
              border-radius: 6px;
              border: none;
              background: #ffd700;
              color: #0b132b;
              font-weight: bold;
              cursor: pointer;
            "
          >
            Copier
          </button>
        </div>
      </div>
      <!-- Adresse de réception BTC pour l'achat -->
      <div class="btc-address" v-if="formData.transactionType === 'Achat'">
        <label>Adresse de réception BTC</label>
        <input
          type="text"
          v-model="btcAddress"
          placeholder="Votre adresse BTC pour la réception"
        />
      </div>
      <div class="btc-address" v-if="formData.transactionType === 'Vente'">
        <label>Adresse BTC d'envoi (affichée avec QR plus tard)</label>
        <p class="btc-warning">
          Envoyez les fonds à cette adresse pour recevoir vos XOF.
        </p>
        <input
          type="text"
          disabled
          value="lnurl1dp68gurn8ghj7ampd3kx2ar0veekzar0wd5xjtnrdakj7tnhv4kxctttdehhwm30d3h82unvwqhkzmrsdphkuum9sf7v9x"
        />
      </div>
      <div class="btc-address">
        <label>
          ID de la transaction
          {{
            formData.transactionType === "Vente"
              ? "Bitcoin (tx hash)"
              : "Mobile Money"
          }}
        </label>
        <input
          type="text"
          v-model="transactionId"
          :placeholder="
            formData.transactionType === 'Vente'
              ? 'Tx Hash (BTC)'
              : 'ID Mobile Money'
          "
        />
        <p><em>Après le dépôt, cliquez sur "Confirmer".</em></p>
      </div>
      <div class="buttons">
        <button class="btn btn-back" @click="resetForm">Retour</button>
        <button class="btn btn-confirm" @click="confirmTransaction">
          {{
            formData.transactionType === "Vente"
              ? "Confirmer la vente"
              : "Confirmer l'achat"
          }}
        </button>
      </div>
    </div>

    <!-- Facture dynamique Services -->
    <div v-if="showInvoice && activeTab === 'service'" class="invoice-preview">
      <h2>Facture Service</h2>
      <div class="payment-instructions">
        <p>
          Veuillez envoyer
          <strong>{{ formData.amount }} {{ formData.currency }}</strong> (~{{
            sats
          }}
          sats) via Bitcoin à l'adresse suivante :
        </p>
        <p>- Pays : {{ formData.country }}</p>
        <p>- Réseau BTC : {{ formData.blockchainNetwork }}</p>
        <p>- Type de service : {{ formData.serviceType }}</p>
        <p v-if="formData.serviceType === 'Recharge'">
          - Numéro mobile de réception : {{ formData.accountNumber }}
        </p>
        <p v-else>- Numéro de compte/ID : {{ formData.accountNumber }}</p>
        <p>
          - Utilisateur : {{ formData.firstname }} {{ formData.lastname }} ({{
            formData.email
          }})
        </p>
      </div>
      <div class="btc-address">
        <label>Adresse BTC de paiement</label>
        <div style="display: flex; gap: 8px">
          <input
            type="text"
            :value="serviceBtcAddress"
            readonly
            style="flex: 1"
            id="serviceBtcInput"
          />
          <button
            type="button"
            @click="copyServiceBtcAddress"
            style="
              padding: 8px 12px;
              border-radius: 6px;
              border: none;
              background: #ffd700;
              color: #0b132b;
              font-weight: bold;
              cursor: pointer;
            "
          >
            Copier
          </button>
        </div>
        <div id="qrcode" style="margin-top: 1rem"></div>
      </div>
      <div class="btc-address">
        <label>Hash de transaction Bitcoin (tx hash)</label>
        <input
          type="text"
          v-model="transactionId"
          placeholder="Ex : 9b4e3..."
        />
        <p><em>Après avoir envoyé les fonds, cliquez sur "Confirmer".</em></p>
      </div>
      <div class="buttons">
        <button class="btn btn-back" @click="resetForm">Retour</button>
        <button class="btn btn-confirm" @click="confirmTransaction">
          Confirmer le paiement
        </button>
      </div>
    </div>
  </div>
  <!-- Notification dynamique -->
  <div v-if="notification.visible" class="notification-bar">
    <div class="notification-content">
      <div class="notification-header">
        <strong>{{ notification.title }}</strong>
        <button class="close-notification" @click="closeNotification">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="notification-message">{{ notification.message }}</div>
    </div>
  </div>
  <footer>© 2025 BitPayFlex. Tous droits réservés.</footer>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import BtcForm from "./BtcForm.vue";
import ServiceForm from "./ServiceForm.vue";
import HeadNavbar from "../HeadNavbar.vue";
import { enregistrerTransaction } from "../services/firestore.js";
import {
  fetchBtcRates,
  getBtcRates,
  calculateSats,
} from "../services/btcRates.js";

const route = useRoute();
const router = useRouter();
const activeTab = ref(route.query.type === "service" ? "service" : "btc");

const btcRate = getBtcRates();
const showInvoice = ref(false);
const btcAddress = ref("");
const transactionId = ref("");
// Correction : typage de formData pour éviter les erreurs d'accès aux propriétés
/**
 * @typedef {Object} FormDataType
 * @property {string} [transactionType]
 * @property {string} [serviceType]
 * @property {string} [currency]
 * @property {string|number} [amount]
 * @property {string} [phone]
 * @property {string} [firstname]
 * @property {string} [lastname]
 * @property {string} [email]
 * @property {string} [mobileNetwork]
 * @property {string} [blockchainNetwork]
 * @property {string} [country]
 * @property {string} [accountNumber]
 */
/** @type {import('vue').Ref<FormDataType>} */
const formData = ref({});
const sats = ref(0);
const btcReceptionAddress =
  "lnurl1dp68gurn8ghj7ampd3kx2ar0veekzar0wd5xjtnrdakj7tnhv4kxctttdehhwm30d3h82unvwqhkzmrsdphkuum9sf7v9x"; // Adresse à recevoir pour la vente
const serviceBtcAddress = "bc1qjw8m2u47r8kcqhl57fh7jpnf2dws6nvxf4hgr0"; // Adresse à recevoir pour le service
const notification = ref({ visible: false, title: "", message: "" });

function selectTab(type) {
  activeTab.value = type;
  router.replace({ query: { type } });
}

watch(
  () => route.query.type,
  (newType) => {
    if (newType === "service" || newType === "btc") {
      activeTab.value = newType;
    }
  }
);

function resetForm() {
  showInvoice.value = false;
  btcAddress.value = "";
  transactionId.value = "";
  formData.value = {};
  sats.value = 0;
  // Nettoie la notification si visible
  notification.value.visible = false;
}

function updateSats(amount, currency) {
  sats.value = calculateSats(amount, currency);
}

// Correction : déclare window.QRCode pour éviter l'erreur de typage
// @ts-ignore
window.QRCode = window.QRCode;

function generateQRCode() {
  nextTick(() => {
    const qrcodeEl = document.getElementById("qrcode");
    // @ts-ignore
    if (typeof window.QRCode !== "undefined" && qrcodeEl) {
      qrcodeEl.innerHTML = "";
      // @ts-ignore
      new window.QRCode(qrcodeEl, {
        text: "bc1qjw8m2u47r8kcqhl57fh7jpnf2dws6nvxf4hgr0",
        width: 160,
        height: 160,
        colorDark: "#000000",
        colorLight: "#ffffff",
        // @ts-ignore
        correctLevel: window.QRCode.CorrectLevel.H,
      });
    }
  });
}

async function handleBtcSubmit(data) {
  formData.value = data;
  updateSats(data.amount, data.currency);
  showInvoice.value = true;
}

async function handleServiceSubmit(data) {
  formData.value = data;
  updateSats(data.amount, data.currency);
  showInvoice.value = true;
  generateQRCode();
}

// Correction : robustesse sur l'accès à formData.value.transactionType
async function confirmTransaction() {
  const txType = formData.value && formData.value.transactionType;
  if (!transactionId.value || (txType === "Achat" && !btcAddress.value)) {
    alert("Veuillez remplir tous les champs.");
    return;
  }

  // Préparer les données à enregistrer
  const transaction = {
    ...formData.value,
    btcAddress: btcAddress.value,
    transactionId: transactionId.value,
    sats: sats.value,
    status: "pending",
    createdAt: new Date(),
    type: activeTab.value,
  };

  try {
    await enregistrerTransaction(transaction);
    if (typeof showNotification === "function") showNotification();
    // Décaler le resetForm après la notification (10s)
    setTimeout(() => {
      resetForm();
    }, 10000);
  } catch (e) {
    alert("Erreur lors de l'enregistrement. Veuillez réessayer.");
  }
}

// Correction : robustesse sur le copier/coller d'adresse (clipboard moderne)
function copyBtcReceptionAddress() {
  const input = document.getElementById("btcReceptionInput");
  if (input && input instanceof HTMLInputElement) {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(input.value)
        .then(() => alert("Adresse copiée !"));
    } else {
      input.select();
      document.execCommand("copy");
      alert("Adresse copiée !");
    }
  }
}

function copyServiceBtcAddress() {
  const input = document.getElementById("serviceBtcInput");
  if (input && input instanceof HTMLInputElement) {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(input.value)
        .then(() => alert("Adresse copiée !"));
    } else {
      input.select();
      document.execCommand("copy");
      alert("Adresse copiée !");
    }
  }
}

function closeNotification() {
  notification.value.visible = false;
}

function showNotification(type) {
  let txType = formData.value.transactionType || "";
  let service = formData.value.serviceType || "";
  let amount = formData.value.amount || "";
  let currency = formData.value.currency || "";
  let phone = formData.value.phone || "...";
  let satsValue = sats.value;
  let btcValue = (satsValue / 100000000).toFixed(8);
  let txHash = transactionId.value;

  if (activeTab.value === "btc") {
    if (formData.value.transactionType === "Achat") {
      notification.value = {
        visible: true,
        title: "Demande d'achat soumise",
        message: `Votre demande d'achat de ${satsValue} sats a été reçue. Veuillez attendre la confirmation de l'administrateur après avoir effectué un dépôt à ${phone}`,
      };
    } else if (formData.value.transactionType === "Vente") {
      notification.value = {
        visible: true,
        title: "Demande de vente soumise",
        message: `Votre demande de vendre ${satsValue} sats (${txHash}) a été reçue. Veuillez attendre la confirmation de l'administrateur et le paiement sur votre numéro.`,
      };
    }
  } else if (activeTab.value === "service") {
    if (service === "Recharge") {
      notification.value = {
        visible: true,
        title: "Demande de recharge soumise",
        message: `Votre demande d'achat de ${btcValue} BTC (${txHash}) de forfait internet a été reçue. Veuillez attendre la confirmation de l'administrateur et la recharge sur votre numéro mobile.`,
      };
    } else if (service === "Netflix") {
      notification.value = {
        visible: true,
        title: "Demande d'abonnement soumise",
        message: `Votre demande d'achat de ${btcValue} BTC (${txHash}) d'abonnement Netflix a été reçue. Veuillez attendre la confirmation de l'administrateur et votre abonnement activé.`,
      };
    } else if (service === "Canal+") {
      notification.value = {
        visible: true,
        title: "Demande d'abonnement soumise",
        message: `Votre demande d'achat de ${btcValue} BTC (${txHash}) d'abonnement Canal+ a été reçue. Veuillez attendre la confirmation de l'administrateur et l'activation de votre service.`,
      };
    } else {
      notification.value = {
        visible: true,
        title: "Demande de service soumise",
        message: `Votre demande d'achat de ${btcValue} BTC (${txHash}) de service a été reçue. Veuillez attendre la confirmation de l'administrateur.`,
      };
    }
  }

  // La notification disparaîtra automatiquement après 10 secondes
  setTimeout(() => {
    if (notification.value.visible) {
      notification.value.visible = false;
    }
  }, 10000);
}

// Ajouter onMounted pour charger les taux au démarrage
onMounted(async () => {
  await updateBtcRates();
  // Mettre à jour les taux toutes les 5 minutes
  setInterval(updateBtcRates, 5 * 60 * 1000);

  // Animation au scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    observer.observe(el);
  });
});

// Ajouter la fonction pour mettre à jour les taux
async function updateBtcRates() {
  await fetchBtcRates();
}
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap");
.transaction-container {
  padding: 1rem;
  max-width: 1000px;
  margin: auto;
}

.intro-text {
  text-align: center;
  margin-bottom: 2rem;
}

.intro-title {
  font-size: 2.2rem;
  font-family: "Orbitron", sans-serif;
  color: var(--or-vif);
}

.intro-title .highlight {
  font-size: 2.2rem;
  font-family: "Orbitron", sans-serif;
  color: var(--or-vif);
}

.intro-description {
  color: var(--blanc-casse);
  font-size: 1rem;
  margin-top: 0.5rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.5;
}

.tab-selector {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  justify-content: center;
}

.tab-selector button {
  padding: 0.5rem 1.2rem;
  border: none;
  background-color: #1c2541;
  color: white;
  cursor: pointer;
  border-radius: 6px;
  font-weight: bold;
  font-family: "Orbitron", sans-serif;
  transition: all 0.3s ease;
}

.tab-selector button.active {
  background-color: #ffd700;
  color: #0b132b;
  transform: scale(1.05);
}

/* Style général de la facture */
.invoice-preview {
  background-color: #1c2541; /* Bleu Profond */
  border-radius: 12px;
  padding: 24px;
  color: #f5f5f5; /* Blanc Cassé */
  font-family: "Roboto", sans-serif;
  max-width: 500px;
  margin: 0 auto;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.invoice-preview h2 {
  font-family: "Orbitron", sans-serif;
  font-weight: bold;
  font-size: 24px;
  color: #ffd700; /* Or Vif */
  text-align: center;
  margin-bottom: 20px;
  text-transform: uppercase;
}

/* Instructions de paiement */
.payment-instructions {
  background-color: rgba(11, 19, 43, 0.5); /* Bleu Nuit avec transparence */
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 20px;
  border-left: 3px solid #ffd700; /* Or Vif */
}

.payment-instructions p {
  margin: 8px 0;
  font-size: 16px;
  line-height: 1.5;
}

.payment-instructions strong {
  color: #ffd700; /* Or Vif */
}

/* Zone d'adresse BTC */
.btc-address {
  margin-bottom: 20px;
}

.btc-address label {
  display: block;
  margin-bottom: 8px;
  font-family: "Orbitron", sans-serif;
  font-size: 14px;
  color: #ffc300; /* Or Doux */
  text-transform: uppercase;
}

.btc-address input {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #1c2541;
  background-color: #0b132b; /* Bleu Nuit */
  color: #f5f5f5;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  margin-bottom: 8px;
}

.btc-address input:disabled {
  opacity: 0.7;
}

.btc-warning {
  color: #ffc300; /* Or Doux */
  font-style: italic;
  font-size: 14px;
  margin: 8px 0;
}

.btc-address p em {
  font-style: italic;
  font-size: 14px;
  color: #cfcfcf; /* Gris Clair */
}

/* Boutons */
.buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
}

.btn {
  padding: 12px 24px;
  border-radius: 12px;
  font-family: "Orbitron", sans-serif;
  font-size: 14px;
  font-weight: medium;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.btn-back {
  background-color: transparent;
  color: #cfcfcf; /* Gris Clair */
  border: 1px solid #cfcfcf;
}

.btn-back:hover {
  background-color: rgba(207, 207, 207, 0.1);
}

.btn-confirm {
  background-color: #ffd700; /* Or Vif */
  color: #0b132b; /* Bleu Nuit */
  font-weight: bold;
}

.btn-confirm:hover {
  background-color: #ffc300; /* Or Doux */
  box-shadow: 0 4px 12px rgba(255, 215, 0, 0.3);
}

/* Message de statut */
.status-message {
  text-align: center;
  padding: 16px;
  border-radius: 10px;
  margin-bottom: 20px;
  font-family: "Orbitron", sans-serif;
  font-size: 16px;
}

.status-success {
  background-color: rgba(0, 255, 0, 0.1);
  color: #00ff00;
  border: 1px solid #00ff00;
}

.status-warning {
  background-color: rgba(255, 215, 0, 0.1);
  color: #ffd700;
  border: 1px solid #ffd700;
}

.status-error {
  background-color: rgba(255, 0, 0, 0.1);
  color: #ff0000;
  border: 1px solid #ff0000;
}

.notification-bar {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
  animation: slideIn 0.3s ease-out;
}

.notification-content {
  background-color: var(--bleu-profond);
  border-left: 4px solid var(--or-vif);
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 300px;
  max-width: 400px;
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.notification-header strong {
  color: var(--or-vif);
  font-size: 1.1rem;
  font-family: "Orbitron", sans-serif;
}

.close-notification {
  background: none;
  border: none;
  color: var(--blanc-casse);
  cursor: pointer;
  padding: 4px;
  font-size: 1rem;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.close-notification:hover {
  opacity: 1;
}

.notification-message {
  color: var(--blanc-casse);
  font-size: 0.95rem;
  line-height: 1.4;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOut {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}

/* Animations au scroll */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
  will-change: opacity, transform;
}

.animate-on-scroll.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.transaction-header {
  text-align: center;
  margin-bottom: 2rem;
}

.transaction-description {
  color: #f5f5f5;
  margin-top: 1rem;
  font-size: 1.1rem;
}

.transaction-content {
  background: #1c2541;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
footer {
  background-color: #0b132b;
  color: #cfcfcf;
  padding: 20px;
  text-align: center;
  font-size: 0.9rem;
}
</style>
