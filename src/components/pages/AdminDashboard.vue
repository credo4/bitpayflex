<template>
  <div class="admin-dashboard">
    <!-- Header -->
    <header class="admin-header">
      <div class="logo-container">
        <img
          src="../../assets/images/logoBTC.png"
          alt="BitPayFlex"
          class="logo-img"
        />
        <h1 class="logo-text">BitPayFlex</h1>
      </div>
      <div class="admin-controls">
        <button @click="refreshData" class="refresh-btn">
          <i class="fas fa-sync-alt"></i> Actualiser
        </button>
        <div class="user-badge">
          <span>{{ currentUser.email }}</span>
          <button @click="logout" class="logout-btn">
            <i class="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </div>
    </header>

    <!-- Dashboard Content -->
    <main class="dashboard-content">
      <!-- Stats Cards -->
      <div class="stats-grid">
        <DashboardCard
          title="Transactions 24h"
          :value="stats.dailyTransactions"
          icon="exchange-alt"
          trend="up"
          :percentage="stats.dailyGrowth"
          color="gold"
        />
        <DashboardCard
          title="Cours BTC/XOF"
          :value="btcXofRate > 0 ? btcXofRate : '...'"
          value-suffix="XOF"
          icon="btc"
          :trend="btcTrend"
          color="blue"
        >
          <template #footer>
            <div style="font-size: 0.95em; color: #ffd700; margin-top: 2px">
              1 BTC = 100.000.000 sats
            </div>
          </template>
        </DashboardCard>
        <DashboardCard
          title="Volume XOF"
          :value="stats.totalXofVolume.toLocaleString()"
          value-suffix="XOF"
          icon="money-bill-wave"
          trend="up"
          :percentage="stats.xofGrowth"
          color="gold"
        >
          <template #footer>
            <div
              style="
                font-size: 0.95em;
                color: #ffd700;
                margin-top: 2px;
                font-weight: 600;
              "
            >
              Volume 24h :
              <span style="font-weight: 400"
                >{{ stats.xofVolume.toLocaleString() }} XOF</span
              >
            </div>
          </template>
        </DashboardCard>
        <DashboardCard
          title="En attente"
          :value="stats.pendingCount"
          icon="clock"
          trend="neutral"
          color="blue"
        />
      </div>

      <!-- Filters -->
      <div class="filters-section-horizontal">
        <div class="filter-group">
          <label>Type/Service :</label>
          <select v-model="filters.typeService" class="filter-select">
            <option value="all">Tous</option>
            <option value="achat">Achat</option>
            <option value="vente">Vente</option>
            <option value="recharge">Recharge</option>
            <option value="abonnement">Abonnement</option>
          </select>
        </div>
        <div class="filter-group">
          <label>Statut :</label>
          <select v-model="filters.status" class="filter-select">
            <option value="all">Tous</option>
            <option value="pending">En attente</option>
            <option value="confirmed">Confirmées</option>
            <option value="rejected">Rejetées</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Date :</label>
          <input type="date" v-model="filters.date" class="filter-select" />
        </div>

        <button @click="resetFilters" class="filter-reset">
          <i class="fas fa-times"></i> Réinitialiser
        </button>
      </div>

      <!-- Transactions Table -->
      <div class="transactions-table-container">
        <div v-if="loading" class="loading-indicator">
          <i class="fas fa-spinner fa-spin"></i> Chargement...
        </div>

        <div
          v-else-if="
            filteredTransactions.length === 0 &&
            (filters.typeService !== 'all' ||
              filters.status !== 'all' ||
              filters.date)
          "
          class="empty-state"
        >
          <i class="fas fa-database"></i>
          <p>Aucune transaction trouvée</p>
        </div>

        <table v-else class="transactions-table">
          <thead>
            <tr>
              <th @click="sortBy('id')">ID <i :class="sortIcon('id')"></i></th>
              <th @click="sortBy('type')">
                Type/Service <i :class="sortIcon('type')"></i>
              </th>
              <th @click="sortBy('user')">
                Utilisateur <i :class="sortIcon('user')"></i>
              </th>
              <th @click="sortBy('amount')">
                Montant <i :class="sortIcon('amount')"></i>
              </th>
              <th @click="sortBy('date')">
                Date <i :class="sortIcon('date')"></i>
              </th>
              <th @click="sortBy('status')">
                Statut <i :class="sortIcon('status')"></i>
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="tx in paginatedTransactions" :key="tx.id">
              <td>{{ tx.id.slice(0, 8) }}</td>
              <td>
                <span
                  :class="`tx-type tx-type-${
                    tx.transactionType || tx.typeService
                  }`"
                >
                  {{ displayTypeOrService(tx) }}
                </span>
              </td>
              <td>
                <div class="user-info">
                  <div class="user-name">
                    {{ tx.firstName }} {{ tx.lastName }}
                  </div>
                  <div class="user-email">{{ tx.email }}</div>
                </div>
              </td>
              <td>
                <div class="amount-display">
                  <span class="amount">{{ formatAmount(tx) }}</span>
                  <span class="amount-sats" v-if="tx.btcAmount">
                    ≈ {{ calculateSats(tx.btcAmount) }} sats
                  </span>
                </div>
              </td>
              <td>{{ formatDate(tx.createdAt) }}</td>
              <td>
                <span :class="`status-badge status-${tx.status}`">
                  {{ formatStatus(tx.status) }}
                </span>
              </td>
              <td class="actions-cell">
                <button
                  @click="showDetails(tx)"
                  class="action-btn view-btn"
                  title="Détails"
                >
                  <i class="fas fa-eye"></i>
                </button>

                <button
                  v-if="tx.status === 'pending'"
                  @click="approveTransaction(tx.id)"
                  class="action-btn approve-btn"
                  title="Approuver"
                >
                  <i class="fas fa-check"></i>
                </button>

                <button
                  v-if="tx.status === 'pending'"
                  @click="rejectTransaction(tx.id)"
                  class="action-btn reject-btn"
                  title="Rejeter"
                >
                  <i class="fas fa-times"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Pagination -->
        <div class="pagination-controls" v-if="transactions.length > 0">
          <button
            @click="prevPage"
            :disabled="currentPage === 1"
            class="pagination-btn"
          >
            <i class="fas fa-chevron-left"></i>
          </button>

          <span class="page-info"> Page {{ currentPage }} </span>

          <button
            @click="nextPage"
            :disabled="!hasNextPage"
            class="pagination-btn"
          >
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </main>

    <!-- Transaction Details Modal -->
    <TransactionModal
      v-if="selectedTransaction"
      :transaction="selectedTransaction || {}"
      @close="selectedTransaction = null"
      @approve="approveTransaction"
      @reject="rejectTransaction"
    />
    <div
      v-if="selectedTransaction"
      style="
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: red;
        color: white;
      "
    >
      MODAL DEV: {{ selectedTransaction?.id }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { auth, db } from "../../firebase";
import { signOut } from "firebase/auth";
import {
  collection,
  query,
  where,
  onSnapshot,
  updateDoc,
  doc,
  orderBy,
  limit,
  Timestamp,
} from "firebase/firestore";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import DashboardCard from "../UI/DashboardCard.vue";
import TransactionModal from "../TransactionModal.vue";
import { fetchBtcRates, getBtcRates } from "../services/btcRates.js";

const router = useRouter();

// Data
// Correction du typage de loading (doit être un boolean, transactions un tableau)
/**
 * @typedef {Object} Transaction
 * @property {string} id
 * @property {string} [transactionType]
 * @property {string} [typeService]
 * @property {string} [status]
 * @property {string} [currency]
 * @property {string|number} [amount]
 * @property {string} [firstName]
 * @property {string} [lastName]
 * @property {string} [email]
 * @property {Date|null} [createdAt]
 * @property {string} [btcAmount]
 */
/** @type {import('vue').Ref<Transaction[]>} */
const transactions = ref([]);
/** @type {import('vue').Ref<boolean>} */
const loading = ref(true);
/** @type {import('vue').Ref<Transaction|null>} */
const selectedTransaction = ref(null);
const currentPage = ref(1);
const itemsPerPage = 10;
const sortField = ref("createdAt");
const sortDirection = ref("desc");

// Filters
const filters = ref({
  typeService: "all", // fusionné
  status: "all",
  date: "",
});

// Taux de change (à mettre à jour dynamiquement si besoin)
const rates = ref({
  btc_xof: 39000000, // 1 BTC = 39 000 000 XOF (exemple)
  usd_xof: 600, // 1 USD = 600 XOF (exemple)
  eur_xof: 650, // 1 EUR = 650 XOF (exemple)
});

// Stats
const stats = ref({
  dailyTransactions: 0,
  dailyGrowth: 0,
  btcXofRate: rates.value.btc_xof,
  xofVolume: 0,
  xofGrowth: 0,
  pendingCount: 0,
  totalXofVolume: 0, // <--- volume général toutes transactions confirmées
});

// Ajout d'une variable pour suivre l'évolution du prix BTC/XOF
const previousBtcXofRate = ref(rates.value.btc_xof);
const btcTrend = ref("neutral");

watch(
  () => rates.value.btc_xof,
  (newRate, oldRate) => {
    if (newRate > oldRate) btcTrend.value = "up";
    else if (newRate < oldRate) btcTrend.value = "down";
    else btcTrend.value = "neutral";
    previousBtcXofRate.value = oldRate;
  }
);

// Current User
const currentUser = ref({
  email: auth.currentUser?.email || "admin@bitpayflex.com",
});

// Formatted Transactions
const filteredTransactions = computed(() => {
  let result = transactions.value;

  // Nouveau filtre unique typeService
  if (filters.value.typeService !== "all") {
    result = result.filter((tx) => {
      const t = (tx.transactionType || "").toLowerCase();
      const s = (tx.typeService || "").toLowerCase();
      const f = filters.value.typeService;
      if (f === "achat" || f === "vente") return t === f;
      if (f === "recharge" || f === "abonnement") return s === f;
      return false;
    });
  }
  if (filters.value.status !== "all") {
    result = result.filter((tx) => tx.status === filters.value.status);
  }
  if (filters.value.date) {
    const filterDate = new Date(filters.value.date).toISOString().split("T")[0];
    result = result.filter((tx) => {
      const txDate =
        tx.createdAt instanceof Date
          ? tx.createdAt.toISOString().split("T")[0]
          : tx.createdAt
          ? new Date(tx.createdAt).toISOString().split("T")[0]
          : "";
      return txDate === filterDate;
    });
  }

  // Apply sorting
  return [...result].sort((a, b) => {
    let fieldA = a[sortField.value];
    let fieldB = b[sortField.value];
    if (sortField.value === "date" || sortField.value === "createdAt") {
      fieldA = a.createdAt ? new Date(a.createdAt) : new Date(0);
      fieldB = b.createdAt ? new Date(b.createdAt) : new Date(0);
    }
    if (sortField.value === "user") {
      fieldA = `${a.firstName || ""} ${a.lastName || ""}`.toLowerCase();
      fieldB = `${b.firstName || ""} ${b.lastName || ""}`.toLowerCase();
    }
    if (sortField.value === "amount") {
      fieldA = Number(a.amount) || 0;
      fieldB = Number(b.amount) || 0;
    }
    if (sortField.value === "type") {
      fieldA = a.transactionType || a.typeService || "";
      fieldB = b.transactionType || b.typeService || "";
    }
    if (sortField.value === "status") {
      fieldA = a.status || "";
      fieldB = b.status || "";
    }
    if (sortField.value === "id") {
      fieldA = a.id || "";
      fieldB = b.id || "";
    }
    return sortDirection.value === "asc"
      ? fieldA > fieldB
        ? 1
        : -1
      : fieldA < fieldB
      ? 1
      : -1;
  });
});

// Pagination
const paginatedTransactions = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredTransactions.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredTransactions.value.length / itemsPerPage);
});

// Pagination state for Firestore
const lastVisible = ref(null);
const firstVisible = ref(null);
const hasNextPage = ref(false);
const hasPrevPage = ref(false);

// Remplacer les variables btcUsdPrice et btcXofRate
const btcRates = getBtcRates();
const btcXofRate = computed(() => btcRates.value.xof);

// Remplacer la fonction fetchBtcUsdPrice par updateBtcRates
async function updateBtcRates() {
  try {
    await fetchBtcRates();
    // Met à jour rates ET stats pour propagation dynamique
    rates.value.btc_xof = btcRates.value.xof;
    stats.value.btcXofRate = btcRates.value.xof;
  } catch (e) {
    console.error("Erreur lors de la mise à jour des taux BTC:", e);
  }
}

onMounted(() => {
  updateBtcRates();
  // Rafraîchit toutes les 60s
  setInterval(updateBtcRates, 60000);
});

// Methods
const calculateStats = () => {
  const now = new Date();
  const today = now.toISOString().split("T")[0];

  // Transactions du jour
  const dailyTxs = transactions.value.filter((tx) => {
    if (!tx.createdAt) return false;
    const txDate = tx.createdAt
      ? new Date(tx.createdAt).toISOString().split("T")[0]
      : "";
    return txDate === today && tx.status === "confirmed";
  });

  stats.value.dailyTransactions = dailyTxs.length;
  stats.value.pendingCount = transactions.value.filter(
    (tx) => tx.status === "pending"
  ).length;

  // Volume XOF (conversion toutes devises) pour aujourd'hui
  let totalXof = 0;
  dailyTxs.forEach((tx) => {
    if (tx.currency === "XOF") totalXof += Number(tx.amount) || 0;
    else if (tx.currency === "USD")
      totalXof += (Number(tx.amount) || 0) * rates.value.usd_xof;
    else if (tx.currency === "EUR")
      totalXof += (Number(tx.amount) || 0) * rates.value.eur_xof;
  });
  stats.value.xofVolume = totalXof;

  // Volume général XOF (toutes transactions confirmées)
  let totalGeneralXof = 0;
  transactions.value.forEach((tx) => {
    if (tx.status !== "confirmed") return;
    if (tx.currency === "XOF") totalGeneralXof += Number(tx.amount) || 0;
    else if (tx.currency === "USD")
      totalGeneralXof += (Number(tx.amount) || 0) * rates.value.usd_xof;
    else if (tx.currency === "EUR")
      totalGeneralXof += (Number(tx.amount) || 0) * rates.value.eur_xof;
  });
  stats.value.totalXofVolume = totalGeneralXof;

  // Cours BTC/XOF (affiché, pas un volume)
  if (stats.value.btcXofRate !== rates.value.btc_xof) {
    btcTrend.value =
      rates.value.btc_xof > stats.value.btcXofRate
        ? "up"
        : rates.value.btc_xof < stats.value.btcXofRate
        ? "down"
        : "neutral";
  }
  stats.value.btcXofRate = rates.value.btc_xof;
};

let unsubscribeTx = null;

const fetchTransactions = () => {
  loading.value = true;
  if (unsubscribeTx) unsubscribeTx();

  let q = collection(db, "transactions");
  const constraints = [];

  // On ne filtre plus sur transactionType ou typeService côté Firestore
  if (filters.value.status !== "all") {
    constraints.push(where("status", "==", filters.value.status));
  }
  if (filters.value.date) {
    const start = new Date(filters.value.date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(filters.value.date);
    end.setHours(23, 59, 59, 999);
    constraints.push(where("createdAt", ">=", Timestamp.fromDate(start)));
    constraints.push(where("createdAt", "<=", Timestamp.fromDate(end)));
  }
  constraints.push(orderBy("createdAt", "desc"));

  const qFiltered = query(q, ...constraints);

  unsubscribeTx = onSnapshot(qFiltered, (snapshot) => {
    transactions.value = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt:
          data.createdAt && data.createdAt.toDate
            ? data.createdAt.toDate()
            : null,
      };
    });
    calculateStats();
    loading.value = false;
  });
};

// Rafraîchir à chaque changement de filtre
watch(
  filters,
  () => {
    currentPage.value = 1;
    fetchTransactions();
  },
  { deep: true }
);

// On démonte le composant, on arrête le listener
onUnmounted(() => {
  if (unsubscribeTx) unsubscribeTx();
});

// Appel initial
onMounted(() => {
  fetchTransactions();
});

const nextPage = async () => {
  if (hasNextPage.value) {
    currentPage.value++;
    await fetchTransactions();
  }
};

const prevPage = async () => {
  if (currentPage.value > 1) {
    currentPage.value--;
    await fetchTransactions();
  }
};

const refreshData = () => {
  loading.value = true;
  setTimeout(() => {
    calculateStats();
    loading.value = false;
  }, 1000);
};

const showDetails = (tx) => {
  selectedTransaction.value = tx;
  console.log("showDetails:", tx);
};

const approveTransaction = async (txId) => {
  try {
    await updateDoc(doc(db, "transactions", txId), {
      status: "confirmed",
      processedAt: new Date().toISOString(),
      processedBy: currentUser.value.email,
    });
  } catch (error) {
    console.error("Erreur lors de l'approbation:", error);
  }
};

const rejectTransaction = async (txId) => {
  const reason = prompt("Veuillez saisir la raison du rejet:");
  if (reason) {
    try {
      await updateDoc(doc(db, "transactions", txId), {
        status: "rejected",
        reason,
        processedAt: new Date().toISOString(),
        processedBy: currentUser.value.email,
      });
    } catch (error) {
      console.error("Erreur lors du rejet:", error);
    }
  }
};

const logout = async () => {
  try {
    await signOut(auth);
    router.push("/auth");
  } catch (error) {
    console.error("Erreur de déconnexion:", error);
  }
};

const resetFilters = () => {
  filters.value = {
    typeService: "all",
    status: "all",
    date: "",
  };
};

// Helpers
// Correction: formatAmount et calculateSats doivent gérer les cas où tx.amount ou btcAmount sont undefined ou de type number
const formatAmount = (tx) => {
  if (tx.currency === "XOF") {
    return `${Number(tx.amount || 0).toLocaleString()} XOF`;
  }
  return `${tx.amount ?? 0} ${tx.currency ?? ""}`;
};

const calculateSats = (btcAmount) => {
  if (!btcAmount) return "";
  return Math.round(Number(btcAmount) * 100000000).toLocaleString();
};

// Correction: formatType doit gérer les valeurs "achat" et "vente" pour la cohérence avec les options du filtre
const formatType = (type) => {
  const types = {
    buy: "Achat BTC",
    achat: "Achat BTC",
    sell: "Vente BTC",
    vente: "Vente BTC",
    service: "Service",
    btc: "BTC",
  };
  return types[type] || type;
};

const formatServiceType = (type) => {
  const types = {
    recharge: "Recharge",
    abonnement: "Abonnement",
    netflix: "Netflix",
    "canal+": "Canal+",
  };
  return types[type?.toLowerCase()] || type;
};

const formatStatus = (status) => {
  const statuses = {
    pending: "En attente",
    confirmed: "Confirmé",
    rejected: "Rejeté",
  };
  return statuses[status] || status;
};

const formatDate = (dateObj) => {
  if (!dateObj) return "";
  return format(dateObj, "dd MMM yyyy HH:mm", { locale: fr });
};

const sortIcon = (field) => {
  if (sortField.value !== field) return "fas fa-sort";
  return sortDirection.value === "asc" ? "fas fa-sort-up" : "fas fa-sort-down";
};

const sortBy = (field) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === "asc" ? "desc" : "asc";
  } else {
    sortField.value = field;
    sortDirection.value = "asc";
  }
};

const displayTypeOrService = (tx) => {
  if (tx.transactionType) {
    // BTCForm
    return formatType(tx.transactionType);
  } else if (tx.typeService) {
    // ServiceForm
    return formatServiceType(tx.typeService);
  }
  return "-";
};
</script>

<style scoped>
.admin-dashboard {
  background-color: var(--bleu-nuit);
  color: var(--blanc-casse);
  min-height: 100vh;
  padding: 20px;
}

.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  margin-bottom: 30px;
  border-bottom: 1px solid var(--bleu-profond);
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo-img {
  height: 40px;
}

.logo-text {
  font-family: "Orbitron", sans-serif;
  font-weight: 700;
  font-size: 28px;
  color: var(--or-vif);
  position: relative;
  margin: 0;
}

.logo-lightning {
  position: absolute;
  right: -25px;
  top: -5px;
  width: 20px;
  height: 20px;
  color: var(--or-vif);
}

.admin-controls {
  display: flex;
  align-items: center;
  gap: 20px;
}

.refresh-btn {
  background-color: var(--bleu-profond);
  color: var(--or-vif);
  border: none;
  padding: 8px 15px;
  border-radius: 8px;
  font-family: "Orbitron", sans-serif;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.refresh-btn:hover {
  background-color: var(--or-vif);
  color: var(--bleu-nuit);
}

.user-badge {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: var(--bleu-profond);
  padding: 8px 15px;
  border-radius: 8px;
  font-size: 16px;
}

.logout-btn {
  background: none;
  border: none;
  color: var(--gris-clair);
  cursor: pointer;
  font-size: 16px;
}

.logout-btn:hover {
  color: var(--or-vif);
}

.dashboard-content {
  max-width: 1400px;
  margin: 0 auto;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  margin-bottom: 25px;
  align-items: center;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-group label {
  font-family: "Orbitron", sans-serif;
  font-size: 14px;
  color: var(--gris-clair);
}

.filter-select {
  background-color: var(--bleu-profond);
  color: var(--blanc-casse);
  border: 1px solid var(--bleu-profond);
  border-radius: 8px;
  padding: 8px 12px;
  font-family: "Roboto", sans-serif;
}

.filter-reset {
  background: none;
  border: none;
  color: var(--gris-clair);
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  cursor: pointer;
  margin-left: auto;
}

.filter-reset:hover {
  color: var(--or-vif);
}

.filters-section-horizontal {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 24px;
  margin-bottom: 25px;
}

.filters-section-horizontal .filter-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filters-section-horizontal .filter-reset {
  margin-left: 16px;
}

.transactions-table-container {
  background-color: var(--bleu-profond);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.loading-indicator {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 30px;
  color: var(--gris-clair);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 40px;
  color: var(--gris-clair);
}

.empty-state i {
  font-size: 40px;
  color: var(--bleu-profond);
}

.transactions-table {
  width: 100%;
  border-collapse: collapse;
}

.transactions-table th {
  background-color: var(--bleu-nuit);
  color: var(--or-vif);
  font-family: "Orbitron", sans-serif;
  font-weight: 500;
  font-size: 14px;
  text-align: left;
  padding: 15px;
  cursor: pointer;
  user-select: none;
}

.transactions-table td {
  padding: 12px 15px;
  border-bottom: 1px solid rgba(207, 207, 207, 0.1);
  font-size: 16px;
}

.transactions-table tr:hover td {
  background-color: rgba(255, 215, 0, 0.05);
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

.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-weight: 500;
}

.user-email {
  font-size: 12px;
  color: var(--gris-clair);
}

.amount-display {
  display: flex;
  flex-direction: column;
}

.amount {
  font-weight: 500;
}

.amount-sats {
  font-size: 12px;
  color: var(--or-doux);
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

.actions-cell {
  display: flex;
  gap: 8px;
}

.action-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.view-btn {
  background-color: rgba(33, 150, 243, 0.2);
  color: #2196f3;
}

.view-btn:hover {
  background-color: rgba(33, 150, 243, 0.4);
}

.approve-btn {
  background-color: rgba(76, 175, 80, 0.2);
  color: #4caf50;
}

.approve-btn:hover {
  background-color: rgba(76, 175, 80, 0.4);
}

.reject-btn {
  background-color: rgba(244, 67, 54, 0.2);
  color: #f44336;
}

.reject-btn:hover {
  background-color: rgba(244, 67, 54, 0.4);
}

.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 20px;
}

.pagination-btn {
  background-color: var(--bleu-profond);
  color: var(--or-vif);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination-btn:hover:not(:disabled) {
  background-color: var(--or-vif);
  color: var(--bleu-nuit);
}

.page-info {
  font-family: "Orbitron", sans-serif;
  font-size: 14px;
}
</style>
