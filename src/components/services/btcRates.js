import { ref } from "vue";

const btcRates = ref({
  xof: 0,
  usd: 0,
  eur: 0,
});

export async function fetchBtcRates() {
  try {
    const response = await fetch("https://api.yadio.io/exrates/BTC");
    const data = await response.json();

    if (data && data.BTC) {
      btcRates.value = {
        xof: data.BTC.XOF,
        usd: data.BTC.USD,
        eur: data.BTC.EUR,
      };
    }
    return btcRates.value;
  } catch (error) {
    console.error("Erreur lors de la récupération des taux BTC:", error);
    // En cas d'erreur, on retourne les derniers taux connus
    return btcRates.value;
  }
}

export function getBtcRates() {
  return btcRates;
}

// Fonction pour calculer les sats à partir d'un montant et d'une devise
export function calculateSats(amount, currency) {
  if (!amount || !currency || !btcRates.value[currency.toLowerCase()]) {
    return 0;
  }
  return Math.round(
    (Number(amount) / btcRates.value[currency.toLowerCase()]) * 100_000_000
  );
}
