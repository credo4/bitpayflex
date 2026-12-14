<template>
  <div>
    <HeadNavbar />
    <div class="invest-page">
      <!-- Extension - Plus d'infos -->
      <div class="investment-details">
        <h2 class="page-title">Plans d'investissement et conseils sur BTC</h2>
        <p class="page-subtitle">
          Assurez votre avenir en épargnant en bitcoins. Accédez à des
          stratégies d'investissement personnalisées et à des conseils d'experts
          en créant un compte.
        </p>

        <div class="investment-features">
          <div
            class="feature-item"
            v-for="(feature, index) in features"
            :key="index"
          >
            <input
              type="checkbox"
              :id="feature.id"
              class="feature-checkbox"
              v-model="feature.checked"
            />
            <label :for="feature.id">
              <div class="feature-title">{{ feature.title }}</div>
              <div class="feature-description">{{ feature.description }}</div>
            </label>
          </div>
        </div>

        <div class="cta-section">
          <p class="cta-text">
            Prêt à planifier votre avenir en bitcoins ? Créez un compte ou
            connectez-vous pour accéder aux plans d'investissement.
          </p>
          <button class="cta-button btn-large" @click="goToAuth">
            DÉMARRER AVEC LES INVESTISSEMENTS
          </button>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import HeadNavbar from "../HeadNavbar.vue";
import Footer from "../Footer.vue";

const router = useRouter();

function goToAuth() {
  router.push("/auth");
}

const features = ref([
  {
    id: "feature1",
    title: "Sécurisez votre épargne",
    description:
      "Apprenez des stratégies pour augmenter vos avoirs en bitcoins sur le long terme. Nous vous guidons, vous contrôlez vos fonds dans votre propre portefeuille.",
    checked: false,
  },
  {
    id: "feature2",
    title: "Vous gardez le contrôle de votre clé privée",
    description:
      "BitPayflex ne garde pas vos fonds. Vos bitcoins restent en sécurité dans votre wallet personnel.",
    checked: true,
  },
  {
    id: "feature3",
    title: "Plan Premium",
    description:
      "Accédez à des des stratégies d'investissement avancées, des informations sur les marchés et une assistance prioritaire grâce à nos plans d'abonnement premium.",
    checked: false,
  },
  {
    id: "feature4",
    title: "Suivi et Conseils d'Experts",
    description:
      "Bénéficiez de conseils d'investissement personnalisés en fonction de vos objectifs et de votre tolérance au risque, pour vous aider à naviguer sur le marché du bitcoin.",
    checked: true,
  },
]);
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700&family=Roboto:wght@400;500&display=swap");

.invest-page {
  max-width: 1000px;
  margin: auto;
  padding: 3rem 1.5rem;
  color: var(--blanc-casse);
}

.title {
  font-family: "Orbitron", sans-serif;
  font-size: 2rem;
  color: var(--or-vif);
  text-align: center;
  margin-bottom: 1.5rem;
}

.intro {
  text-align: center;
  margin-bottom: 2rem;
  color: var(--gris-clair);
}

.plans {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  margin-bottom: 4rem;
}

.plan-card {
  background-color: var(--bleu-profond);
  padding: 2rem;
  border-radius: 10px;
  width: 300px;
  box-shadow: 0 5px 15px rgba(255, 215, 0, 0.1);
  text-align: center;
  border: 1px solid #ffd70044;
}

.plan-card h2 {
  color: var(--or-vif);
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
}

.plan-card p {
  font-size: 0.95rem;
  margin-bottom: 1rem;
  color: var(--gris-clair);
}

.plan-card ul {
  list-style: none;
  padding: 0;
  margin-bottom: 1rem;
  color: var(--gris-clair);
  font-size: 0.85rem;
  text-align: left;
}

.plan-card ul li {
  margin-bottom: 0.5rem;
  position: relative;
  padding-left: 1.2rem;
}

.plan-card ul li::before {
  content: "\2713";
  position: absolute;
  left: 0;
  color: var(--or-vif);
}

.cta-section {
  text-align: center;
  margin-top: 30px;
}

.cta-text {
  font-size: 16px;
  margin-bottom: 20px;
  color: var(--gris-clair);
  text-align: center;
}

.cta-button {
  background-color: var(--or-vif);
  color: var(--bleu-nuit);
  padding: 10px 24px;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  text-transform: uppercase;
  transition: background-color 0.3s ease;
  font-family: "Orbitron", sans-serif;
  display: block;
  margin: 0 auto;
}

.btn-large {
  padding: 18px 40px;
  font-size: 1rem;
}

.investment-details {
  background-color: var(--bleu-profond);
  padding: 25px;
  border-radius: 15px;
}

.page-title {
  font-family: "Orbitron", sans-serif;
  font-size: 28px;
  color: var(--or-vif);
  margin-bottom: 15px;
  text-align: center;
}

.page-subtitle {
  font-size: 16px;
  color: var(--gris-clair);
  text-align: center;
  margin-bottom: 30px;
}

.feature-item {
  margin-bottom: 25px;
  padding-left: 35px;
  position: relative;
  transition: opacity 0.3s;
}

.feature-item:last-child {
  margin-bottom: 0;
}

.feature-checkbox {
  position: absolute;
  left: 0;
  top: 3px;
  width: 20px;
  height: 20px;
  accent-color: var(--or-vif);
}

.feature-title {
  font-family: "Orbitron", sans-serif;
  font-size: 18px;
  color: var(--or-vif);
  margin-bottom: 8px;
}

.feature-description {
  font-size: 14px;
  color: var(--gris-clair);
}
</style>
