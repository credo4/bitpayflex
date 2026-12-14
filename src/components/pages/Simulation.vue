<template>
  <div>
    <HeadNavbar />
    <div class="simulation-container">
      <h2>Simuler votre &eacute;pargne</h2>
      <div class="content-wrapper">
        <div class="form-section">
          <div class="exchange-info">
            <h3>AUJOURD'HUI</h3>
            <p class="exchange-rate">
              1 BTC = {{ btcRates.xof.toLocaleString() }} XOF<br />
              1 BTC = {{ btcRates.usd.toLocaleString() }} USD<br />
              1 BTC = 100 000 000 sats
            </p>
            <p class="sat-info">
              Un Sat (Satoshi) représente la plus petite unité de division du
              bitcoin
            </p>
            <p class="sat-info">100 millions de Satoshi composent 1 bitcoin</p>
          </div>
          <label>Si J'avais Investi</label>
          <input type="number" v-model="investment" />
          <label>Chaque</label>
          <select v-model="frequency">
            <option value="weekly">Semaine</option>
            <option value="monthly">Mois</option>
          </select>
          <label>Pendant</label>
          <select v-model="period">
            <option value="1">1 an</option>
            <option value="3">3 ans</option>
            <option value="3">4 ans</option>
            <option value="5">5 ans</option>
          </select>
          <button class="cta" @click="generateData">
            Générer la simulation
          </button>
          <div class="result" v-if="showResults">
            <p>
              Total investi :
              <strong>{{ totalInvested.toLocaleString() }} XOF</strong>
            </p>
            <p>
              Bitcoin acquis :
              <strong
                >({{ (btcValue * 100000000).toLocaleString() }} sats)
                {{ btcValue.toFixed(8) }} BTC</strong
              >
            </p>
            <p>
              Plus-value :
              <strong>{{ plusValuePercentage.toLocaleString() }}%</strong>
            </p>
          </div>
        </div>
        <div class="chart-section">
          <Line
            :key="chartData.labels.length"
            :data="chartData"
            :options="chartOptions"
          />
          <button class="cta-invest" @click="goToInvestPage">
            J'ouvre mon plan épargne Bitcoin
          </button>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { Line } from "vue-chartjs";
import HeadNavbar from "../HeadNavbar.vue";
import Footer from "../Footer.vue";
import { useRouter } from "vue-router";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";
import { fetchBtcRates, getBtcRates } from "../services/btcRates.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
);

const router = useRouter();

const investment = ref(10000);
const frequency = ref("monthly");
const period = ref("1");
const btcValue = ref(0);
const totalInvested = ref(0);
const showResults = ref(false);
const plusValuePercentage = ref(0);

const btcRates = getBtcRates();

/**
 * @typedef {object} ChartDataset
 * @property {string} label
 * @property {number[]} data
 * @property {string} borderColor
 * @property {string} backgroundColor
 * @property {boolean|string} fill
 * @property {number} tension
 * @property {string} yAxisID
 */

/**
 * @type {import('vue').Ref<{ labels: string[], datasets: ChartDataset[] }>}
 */
const chartData = ref({
  labels: [],
  datasets: [
    {
      label: "Total Investi (XOF)",
      data: [],
      borderColor: "rgba(255, 215, 0, 0.5)",
      backgroundColor: "rgba(255, 159, 64, 0.1)",
      fill: false,
      tension: 0.3,
      yAxisID: "y",
      borderDash: [5, 5],
    },
    {
      label: "Valeur Actuelle (XOF)",
      data: [],
      borderColor: "#FFD700",
      backgroundColor: "rgba(255, 215, 0, 0.1)",
      fill: "origin",
      tension: 0.3,
      yAxisID: "y",
    },
    {
      label: "Bitcoin Acquis (BTC)",
      data: [],
      borderColor: "#42A5F5",
      backgroundColor: "rgba(66, 165, 245, 0.1)",
      fill: false,
      tension: 0.3,
      yAxisID: "y1",
    },
  ],
});

const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      labels: {
        color: "#F5F5F5",
      },
    },
    tooltip: {
      callbacks: {
        label: function (context) {
          if (context.dataset.label === "Bitcoin Acquis (BTC)") {
            return `BTC: ${parseFloat(context.raw).toFixed(8)}`;
          } else {
            return `${context.dataset.label}: ${parseFloat(context.raw).toFixed(
              2
            )} XOF`;
          }
        },
      },
    },
  },
  scales: {
    y: {
      type: "linear",
      position: "left",
      ticks: { color: "#CFCFCF" },
      title: { display: true, text: "Montant (XOF)", color: "#CFCFCF" },
    },
    y1: {
      type: "linear",
      position: "right",
      ticks: { color: "#FFD700" },
      title: { display: true, text: "Bitcoin Acquis (BTC)", color: "#FFD700" },
      grid: {
        drawOnChartArea: false,
      },
    },
    x: {
      type: "category",
      ticks: { color: "#CFCFCF" },
      title: { display: true, text: "Date", color: "#CFCFCF" },
    },
  },
};

function generateData() {
  // Utiliser le taux actuel pour les calculs
  const currentBtcRate = btcRates.value.xof;

  // Définir les taux historiques moyens par année et par fréquence
  const historicalRates = {
    weekly: {
      1: 47000000, // Taux moyen pour 1 an (52 semaines)
      3: 40000000, // Taux moyen pour 3 ans
      4: 35000000, // Taux moyen pour 4 ans
      5: 30000000, // Taux moyen pour 5 ans
    },
    monthly: {
      1: 45000000, // Taux moyen pour 1 an (12 mois)
      3: 35000000, // Taux moyen pour 3 ans
      4: 30000000, // Taux moyen pour 4 ans
      5: 25000000, // Taux moyen pour 5 ans
    },
  };

  const startDate = new Date("2019-01-01");
  const endDate = new Date();

  chartData.value.labels = [];
  chartData.value.datasets[0].data = [];
  chartData.value.datasets[1].data = [];
  chartData.value.datasets[2].data = [];

  let currentTotalInvested = 0;
  let currentTotalBTC = 0;
  let currentDate = new Date(startDate);

  // Calculer le nombre de périodes en fonction de la fréquence et de la période choisie
  const years = parseInt(period.value);
  const months = years * 12;
  const weeks = years * 52;
  const totalPeriods = frequency.value === "weekly" ? weeks : months;

  // Utiliser le taux historique correspondant à la période et à la fréquence choisies
  const historicalBtcRate =
    historicalRates[frequency.value][years] || historicalRates.monthly[1];

  while (
    currentDate <= endDate &&
    chartData.value.labels.length < totalPeriods
  ) {
    const yearMonthDay = `${currentDate.getFullYear()}-${(
      currentDate.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}-${currentDate.getDate().toString().padStart(2, "0")}`;

    // Calculer le montant investi pour cette période
    const investedThisPeriod = Number(investment.value);
    if (!isNaN(investedThisPeriod) && investedThisPeriod > 0) {
      // Calculer le BTC acquis avec le taux historique de la période et de la fréquence
      const btcAcquiredThisPeriod = investedThisPeriod / historicalBtcRate;
      currentTotalInvested += investedThisPeriod;
      currentTotalBTC += btcAcquiredThisPeriod;
    }

    chartData.value.labels.push(yearMonthDay);
    chartData.value.datasets[0].data.push(currentTotalInvested);

    // Calculer la valeur actuelle du BTC acquis avec le taux actuel
    const currentValueOfBTC = currentTotalBTC * currentBtcRate;
    chartData.value.datasets[1].data.push(currentValueOfBTC);
    chartData.value.datasets[2].data.push(
      parseFloat(currentTotalBTC.toFixed(8))
    );

    // Avancer la date selon la fréquence
    if (frequency.value === "weekly") {
      currentDate.setDate(currentDate.getDate() + 7);
    } else {
      currentDate.setMonth(currentDate.getMonth() + 1);
    }
  }

  // Formater les dates pour l'affichage
  chartData.value.labels = chartData.value.labels.map((dateString) => {
    const [year, month, day] = dateString.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    return date.toLocaleString("fr-FR", { year: "numeric", month: "short" });
  });

  // Mettre à jour les résultats
  totalInvested.value = currentTotalInvested;
  btcValue.value = currentTotalBTC;

  // Calculer la plus-value finale avec le taux actuel
  const finalValueOfBTC = currentTotalBTC * currentBtcRate;
  const plusValueInXOF = finalValueOfBTC - currentTotalInvested;
  const plusValuePercent = (plusValueInXOF / currentTotalInvested) * 100;
  plusValuePercentage.value = Number(plusValuePercent.toFixed(2));

  // Logs pour déboguer
  console.log("Fréquence:", frequency.value);
  console.log("Période choisie:", years, "ans");
  console.log("Nombre total de périodes:", totalPeriods);
  console.log("Taux historique utilisé:", historicalBtcRate);
  console.log("Taux BTC actuel:", currentBtcRate);
  console.log("Total investi:", currentTotalInvested);
  console.log("BTC acquis:", currentTotalBTC);
  console.log("Valeur actuelle:", finalValueOfBTC);
  console.log("Plus-value en XOF:", plusValueInXOF);
  console.log("Plus-value en %:", plusValuePercent);

  showResults.value = true;
}

// Mettre à jour la simulation quand les taux changent
watch(
  () => btcRates.value,
  () => {
    if (showResults.value) {
      generateData();
    }
  },
  { deep: true }
);

// Mettre à jour la simulation quand les paramètres changent
watch([investment, frequency, period], () => {
  if (showResults.value) {
    generateData();
  }
});

onMounted(async () => {
  await fetchBtcRates();
  setInterval(fetchBtcRates, 5 * 60 * 1000);
});

function goToInvestPage() {
  router.push("/auth");
}
</script>

<style scoped>
.simulation-container {
  padding: 2rem;
  background-color: #0b132b;
  color: #f5f5f5;
  font-family: "Orbitron", sans-serif;
  min-height: calc(100vh - 120px);
}

.content-wrapper {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.form-section {
  flex: 0 0 400px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-section p,
label {
  font-family: "corde source pro", monospace;
  font-size: 16px;
}

.form-section input,
.form-section select {
  padding: 0.5rem;
  border-radius: 8px;
  border: 1px solid #cfcfcf;
  background-color: #1c2541;
  color: #f5f5f5;
}

.cta {
  background-color: #ffd700;
  color: #000;
  font-weight: bold;
  padding: 0.6rem;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-family: "Orbitron", sans-serif;
  text-transform: uppercase;
  transition: 0.3s ease;
  margin-top: 1.5rem;
}

.cta:hover {
  background-color: #ffc300;
  box-shadow: 0 0 8px #ffc300;
}

.cta-invest {
  background-color: #ffd700;
  color: #000;
  font-weight: bold;
  padding: 0.6rem;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-family: "Orbitron", sans-serif;
  text-transform: uppercase;
  transition: 0.3s ease;
  margin-top: 1.5rem;
  width: 50%;
  display: block;
  margin-left: auto;
  margin-right: auto;
}

.cta-invest:hover {
  background-color: #ffc300;
  box-shadow: 0 0 8px #ffc300;
}

.chart-section {
  flex: 1;
  min-width: 500px;
  background-color: #1c2541;
  padding: 1.5rem;
  border-radius: 10px;
  height: fit-content;
}

.exchange-info {
  background-color: #1c2541;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  border: 1px solid #ffd70044;
}

.exchange-info h3 {
  color: #ffd700;
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
}

.exchange-rate {
  font-size: 1.1rem;
  font-weight: bold;
  color: #f5f5f5;
  margin: 0.5rem 0;
}

.sat-info {
  font-size: 0.9rem;
  color: #cfcfcf;
  margin: 0.3rem 0;
  line-height: 1.4;
}

/* Responsive Styles */
@media (max-width: 834px) {
  .simulation-container {
    padding: 1rem;
  }

  .content-wrapper {
    flex-direction: column;
    gap: 1rem;
  }

  .form-section {
    flex: 0 0 auto; /* Reset flex properties */
    width: 100%; /* Make form take full width */
    max-width: none; /* Remove max-width constraint */
  }

  .chart-section {
    flex: 0 0 auto; /* Reset flex properties */
    min-width: auto; /* Allow chart to shrink */
    width: 100%; /* Make chart take full width */
    padding: 1rem;
  }

  .cta-invest {
    width: 100%; /* Make button full width on small screens */
  }

  .page-title {
    font-size: 24px; /* Adjust font size for smaller screens */
  }

  .page-subtitle {
    font-size: 14px;
  }

  .exchange-info h3 {
    font-size: 1rem;
  }

  .exchange-rate {
    font-size: 1rem;
  }

  .sat-info {
    font-size: 0.8rem;
  }
}
</style>
