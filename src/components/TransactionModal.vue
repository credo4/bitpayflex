<template>
  <div class="modal-overlay" @click.self="closeModal">
    <div class="modal-container">
      <div class="modal-header">
        <h2>Détails de la transaction</h2>
        <button @click="closeModal" class="close-btn">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <div class="modal-body">
        <div class="transaction-details">
          <div class="detail-row">
            <span class="detail-label">ID:</span>
            <span class="detail-value">{{ transaction.id }}</span>
          </div>

          <div class="detail-row">
            <span class="detail-label">Type:</span>
            <span :class="`tx-type tx-type-${transaction.type}`">
              {{ formatType(transaction.type) }}
            </span>
          </div>

          <div class="detail-row">
            <span class="detail-label">Utilisateur:</span>
            <span class="detail-value">
              {{ transaction.firstName }} {{ transaction.lastName }}
              <small>({{ transaction.email }})</small>
            </span>
          </div>

          <div class="detail-row">
            <span class="detail-label">Montant:</span>
            <span class="detail-value">
              {{ formatAmount(transaction) }}
              <span v-if="transaction.btcAmount" class="sats-value">
                (≈ {{ calculateSats(transaction.btcAmount) }} sats)
              </span>
            </span>
          </div>

          <div class="detail-row">
            <span class="detail-label">Date:</span>
            <span class="detail-value">{{
              formatDate(transaction.createdAt)
            }}</span>
          </div>

          <div class="detail-row">
            <span class="detail-label">Numero/ID:</span>
            <span class="detail-value">{{
              formatDate(transaction.numeroReception)
            }}</span>
          </div>

          <div class="detail-row">
            <span class="detail-label">Statut:</span>
            <span :class="`status-badge status-${transaction.status}`">
              {{ formatStatus(transaction.status) }}
            </span>
          </div>

          <div class="detail-row">
            <span class="detail-label">Opération:</span>
            <span class="detail-value">{{ transaction.transactionType }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Catégorie:</span>
            <span class="detail-value">{{ transaction.type }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Date:</span>
            <span class="detail-value">{{
              formatDate(transaction.createdAt)
            }}</span>
          </div>

          <div v-if="transaction.type === 'buy'" class="detail-row">
            <span class="detail-label">Adresse BTC:</span>
            <span class="detail-value">{{
              transaction.btcAddress || "Non spécifiée"
            }}</span>
          </div>

          <div v-if="transaction.type === 'sell'" class="detail-row">
            <span class="detail-label">Numéro Mobile Money:</span>
            <span class="detail-value">{{ transaction.numeroReception }}</span>
          </div>

          <div v-if="transaction.type === 'service'" class="detail-row">
            <span class="detail-label">Service:</span>
            <span class="detail-value">{{ transaction.serviceType }}</span>
          </div>

          <div v-if="transaction.processedAt" class="detail-row">
            <span class="detail-label">Traité le:</span>
            <span class="detail-value">{{
              formatDate(transaction.processedAt)
            }}</span>
          </div>

          <div v-if="transaction.processedBy" class="detail-row">
            <span class="detail-label">Traité par:</span>
            <span class="detail-value">{{ transaction.processedBy }}</span>
          </div>

          <div v-if="transaction.reason" class="detail-row">
            <span class="detail-label">Raison du rejet:</span>
            <span class="detail-value">{{ transaction.reason }}</span>
          </div>
        </div>

        <ul>
          <li v-for="(value, key) in transaction" :key="key">
            <strong>{{ key }}:</strong> {{ value }}
          </li>
        </ul>

        <div v-if="transaction.status === 'pending'" class="modal-actions">
          <button @click="approve" class="action-btn approve-btn">
            <i class="fas fa-check"></i> Approuver
          </button>
          <button @click="reject" class="action-btn reject-btn">
            <i class="fas fa-times"></i> Rejeter
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { format } from "date-fns";
import { fr } from "date-fns/locale";

const props = defineProps({
  transaction: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["close", "approve", "reject"]);

const closeModal = () => {
  emit("close");
};

const approve = () => {
  emit("approve", props.transaction.id);
  closeModal();
};

const reject = () => {
  const reason = prompt("Veuillez saisir la raison du rejet:");
  if (reason) {
    emit("reject", props.transaction.id, reason);
    closeModal();
  }
};

// Helper functions
const formatType = (type) => {
  const types = {
    buy: "Achat BTC",
    sell: "Vente BTC",
    service: "Service",
  };
  return types[type] || type;
};

const formatStatus = (status) => {
  const statuses = {
    pending: "En attente",
    confirmed: "Confirmé",
    rejected: "Rejeté",
  };
  return statuses[status] || status;
};

const formatDate = (dateValue) => {
  if (!dateValue) return "";
  // Supporte Date, timestamp string, ou nombre
  let dateObj;
  if (dateValue instanceof Date) {
    dateObj = dateValue;
  } else if (typeof dateValue === "string" && !isNaN(Date.parse(dateValue))) {
    dateObj = new Date(dateValue);
  } else if (typeof dateValue === "number") {
    dateObj = new Date(dateValue);
  } else {
    return "";
  }
  if (isNaN(dateObj.getTime())) return "";
  return format(dateObj, "dd MMM yyyy HH:mm", { locale: fr });
};

const formatAmount = (tx) => {
  if (!tx) return "";
  if (tx.currency === "XOF") {
    return `${parseFloat(tx.amount || 0).toLocaleString()} XOF`;
  }
  return `${tx.amount ?? ""} ${tx.currency ?? ""}`;
};

const calculateSats = (btcAmount) => {
  if (!btcAmount) return "";
  return Math.round(parseFloat(btcAmount) * 100000000).toLocaleString();
};
</script>

<style scoped>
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
}

.modal-container {
  background-color: var(--bleu-profond);
  border-radius: 12px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
  border: 1px solid var(--or-vif);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid rgba(207, 207, 207, 0.1);
}

.modal-header h2 {
  font-family: "Orbitron", sans-serif;
  color: var(--or-vif);
  margin: 0;
  font-size: 20px;
}

.close-btn {
  background: none;
  border: none;
  color: var(--gris-clair);
  font-size: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.close-btn:hover {
  color: var(--or-vif);
}

.modal-body {
  padding: 20px;
}

.transaction-details {
  display: grid;
  grid-template-columns: 1fr;
  gap: 15px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(207, 207, 207, 0.1);
}

.detail-label {
  font-weight: bold;
  color: var(--gris-clair);
  font-family: "Orbitron", sans-serif;
  font-size: 14px;
}

.detail-value {
  text-align: right;
  color: var(--blanc-casse);
  font-size: 16px;
}

.detail-value small {
  color: var(--gris-clair);
  font-size: 12px;
}

.tx-type {
  font-family: "Orbitron", sans-serif;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 4px;
  text-transform: uppercase;
}

.tx-type-buy {
  background-color: rgba(0, 128, 0, 0.2);
  color: #4caf50;
}

.tx-type-sell {
  background-color: rgba(255, 87, 34, 0.2);
  color: #ff5722;
}

.tx-type-service {
  background-color: rgba(33, 150, 243, 0.2);
  color: #2196f3;
}

.status-badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 12px;
  font-family: "Orbitron", sans-serif;
  font-size: 12px;
  text-transform: uppercase;
}

.status-pending {
  background-color: rgba(255, 193, 7, 0.2);
  color: var(--or-doux);
  border: 1px solid var(--or-doux);
}

.status-confirmed {
  background-color: rgba(76, 175, 80, 0.2);
  color: #4caf50;
  border: 1px solid #4caf50;
}

.status-rejected {
  background-color: rgba(244, 67, 54, 0.2);
  color: #f44336;
  border: 1px solid #f44336;
}

.sats-value {
  color: var(--or-doux);
  font-size: 12px;
}

.modal-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid rgba(207, 207, 207, 0.1);
}

.action-btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-family: "Orbitron", sans-serif;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.approve-btn {
  background-color: rgba(76, 175, 80, 0.2);
  color: #4caf50;
  border: 1px solid #4caf50;
}

.approve-btn:hover {
  background-color: rgba(76, 175, 80, 0.4);
}

.reject-btn {
  background-color: rgba(244, 67, 54, 0.2);
  color: #f44336;
  border: 1px solid #f44336;
}

.reject-btn:hover {
  background-color: rgba(244, 67, 54, 0.4);
}
</style>
