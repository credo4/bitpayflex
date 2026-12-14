<template>
  <div>
    <HeadNavbar />
    <div class="home-animate">
      <!-- Toute la structure HTML d'accueil migrée ici (déjà nettoyée et optimisée par section) -->
      <!-- Exemple d'intégration -->
      <section class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">
            Simplifiez vos paiements & investissez en Bitcoin en toute confiance
          </h1>
          <p class="hero-subtitle">
            Facilite les paiements instantanés via le Lightning Network ou
            On-chain
          </p>

          <div class="hero-cta">
            <button class="btn btn-primary" @click="ouvrirForm('mode')">
              <i class="fas fa-rocket"></i>
              Démarrer
            </button>
            <a href="#decouvrir" class="btn btn-secondary">
              <i class="fas fa-play-circle"></i>
              Voir la démo
            </a>
          </div>

          <div class="currency-tabs">
            <div class="currency-tab active">BTC/USD</div>
            <div class="currency-tab">BTC/EUR</div>
            <div class="currency-tab">BTC/XOF</div>
          </div>
        </div>

        <div class="bitcoin-animation">
          <img
            src="../../assets/images/BTC.png"
            alt="Bitcoin"
            class="bitcoin-img"
          />
        </div>
      </section>

      <!-- Autres sections -->
      <!-- ... features, how-it-works, why-bitpayflex, savings-plan, faq, etc. ... -->
      <section class="section-container">
        <!-- Fonctionnalités -->
        <div class="features animate-on-scroll">
          <div class="feature-card">
            <div class="feature-icon">
              <!-- Icon: Wallet -->
              <span class="hugeicons--bitcoin-transaction"></span>
            </div>
            <h3>Acheter / Vendre BTC</h3>
            <p>Achetez ou vendez des bitcoins rapidement</p>
            <button class="cta-button" @click="ouvrirForm('btc')">
              Acheter/Vendre
            </button>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <!-- Icon: Pay -->
              <span class="hugeicons--file-bitcoin"></span>
            </div>
            <h3>Payer vos factures</h3>
            <p>Réglez vos factures et vos abonnements</p>
            <button class="cta-button" @click="ouvrirForm('service')">
              Payer
            </button>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <!-- Icon: Invest -->
              <span class="hugeicons--trade-up"></span>
            </div>
            <h3>Commencez à Investir</h3>
            <p>Investissez automatiquement en BTC</p>
            <button class="cta-button" @click="router.push('/invest')">
              Investir
            </button>
          </div>
        </div>
      </section>
      <!-- Comment ça marche -->
      <section class="section-container">
        <div class="section-header">
          <h2>Comment ça marche ?</h2>
        </div>
        <!-- Étapes -->
        <div class="how-it-works animate-on-scroll">
          <div class="steps">
            <div class="step">
              <div class="step-icon">
                <!-- Icon: Form -->
                <img
                  src="../../assets/images/octicon_checklist-16.svg"
                  alt=""
                />
              </div>
              <p>Renseignez vos informations avec un court formulaire</p>
            </div>
            <div class="step">
              <div class="step-icon">
                <!-- Icon: Bitcoin -->
                <img src="../../assets/images/ri_btc-line.svg" alt="" />
              </div>
              <p>Envoyez votre paiement en Bitcoin</p>
            </div>
            <div class="step">
              <div class="step-icon">
                <!-- Icon: Check -->
                <img
                  src="../../assets/images/healthicons_yes-outline.svg"
                  alt=""
                />
              </div>
              <p>Recevez votre service suite au paiement</p>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION POURQUOI BITPAYFLEX -->
      <section class="why-bitpayflex animate-on-scroll">
        <div class="container">
          <h2>Pourquoi BitPayFlex?</h2>
          <ul class="reasons">
            <li>
              Pas besoin de compte (sauf pour les plans d'investissement).
            </li>
            <li>Frais bas grâce au Lightning Network.</li>
            <li>Sécurisé : L'administrateur garantit chaque transaction.</li>
            <li>100% compatible Mobile Money (MTN, Moov, Celtis).</li>
          </ul>
        </div>
      </section>
      <!-- SECTION PLAN D'ÉPARGNE -->
      <section class="savings-plan animate-on-scroll">
        <div class="container">
          <div class="container-text">
            <h2>
              Pourquoi le plan d'épargne est la meilleure manière d'acheter du
              Bitcoin ?
            </h2>
            <p>
              <span
                >Ne soyez plus stressé par les variations de prix. L'achat
                régulier et la technique du DCA (</span
              ><span
                >Dollar Cost Averaging) sur votre PEB permet de lisser le risque
                pour investir sereinement sur le long terme.</span
              >
            </p>
            <p>
              Lorsque le cours du bitcoin est bas, vous accumulez plus de
              satoshis* pour le même prix.
            </p>
            <p>
              Lorsque le cours du bitcoin est haut, vous augmentez la valeur de
              votre épargne.
            </p>
            <p>
              <em style="font-style: normal; font-weight: bold"
                >*Un Sat (Satoshi) représente la plus petite unité de division
                du bitcoin.</em
              >
            </p>
            <button class="cta-button" @click="router.push('/simulation')">
              Découvrir le simulateur d'épargne
            </button>
          </div>
          <div class="chart-image">
            <img
              src="../../assets/images/coursBTC.png"
              alt="Graphique DCA"
              data-aos="zoom-in"
              data-aos-delay="200"
            />
          </div>
        </div>
      </section>
      <!-- SECTION BITCOIN -->
      <section class="why-bitcoin animate-on-scroll">
        <div class="container">
          <h2>Bitcoin</h2>
          <h3 class="intro">Pourquoi seulement Bitcoin&nbsp;?</h3>
          <p class="sub-explanation">
            Initialement créé comme un réseau de paiement alternatif, il est
            aujourd'hui surtout utilisé comme actif d'investissement et réserve
            de valeur.
          </p>
          <div class="cards">
            <div class="card" data-aos="fade-up" data-aos-delay="100">
              <img src="../../assets/images/Bitcoin Or.png" alt="Bitcoin or" />
              <h3>Bitcoin, de l'or 2.0</h3>
              <p>
                Bitcoin est une réserve de valeur souvent comparée à de l'or
                numérique.
              </p>
            </div>
            <div class="card" data-aos="fade-up" data-aos-delay="200">
              <img
                src="../../assets/images/21MillionBTC.png"
                alt="21 millions maximum"
              />
              <h3>Bitcoin, 21 millions maximum</h3>
              <p>
                Il n'y en aura jamais plus de 21 millions en circulation. La
                création monétaire sans limite contribue à augmenter
                l'inflation.
              </p>
            </div>
            <div class="card" data-aos="fade-up" data-aos-delay="300">
              <img
                src="../../assets/images/AdoptionBTC.png"
                alt="Adoption Bitcoin"
              />
              <h3>Bitcoin, une adoption progressive</h3>
              <p>
                Son usage devrait se généraliser d'ici 10 à 20 ans. Il faut
                investir dans cet actif dès maintenant.
              </p>
            </div>
          </div>
        </div>
      </section>
      <!-- SECTION FAQ -->
      <section class="faq-section" id="faq">
        <div class="section-container">
          <h2>FAQs</h2>
          <div class="faq-grid">
            <div
              class="faq-item"
              v-for="(faq, idx) in faqs"
              :key="idx"
              :class="{ active: openFaq === idx }"
            >
              <div class="faq-question" @click="toggleFaq(idx)">
                <span>{{ openFaq === idx ? "−" : "+" }}</span>
                {{ faq.question }}
              </div>
              <div class="faq-content">
                {{ faq.answer }}
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- Section Referral Program -->
      <!-- <div id="referral" class="referral-section">
        <h2 class="section-title">Referral Program</h2>
        <div class="referral-content">
          <p>Partagez votre lien de référence unique et bénéficiez d'une</p>
          <p class="highlight">
            réduction de 5 % sur les frais de transaction.
          </p>
          <p>chaque parrainage réussi !</p>
        </div>
        <div class="coming-soon">
          La fonctionnalité de lien de parrainage sera bientôt disponible.
        </div>
      </div> -->

      <!-- Composant de formulaire conditionnel -->
      <Modal v-if="formVisible" @fermer="formVisible = false">
        <TransactionForm />
      </Modal>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import Modal from "../../components/Modal.vue";
import HeadNavbar from "../../components/HeadNavbar.vue";
import Footer from "../../components/Footer.vue";
import TransactionForm from "../../components/Process/TransactionForm.vue";
import "../../assets/css/home.css";
// import anime from "animejs";

const router = useRouter();
const formVisible = ref(false);
const formMode = ref("btc");
const openFaq = ref(null); // index ouvert ou null

const faqs = [
  {
    question: "Qu'est-ce que BitPayFlex ?",
    answer:
      "BitPayFlex est une plateforme africaine qui simplifie l'usage du Bitcoin au quotidien. Avec nous, vous pouvez : Acheter/vendre du BTC (via Lightning Network ou On-Chain) et recevoir instantanément des XOF sur votre Mobile Money (MTN, Moov, Celtis). Payer des services : recharges GSM, abonnements Netflix, Canal+ directement avec vos BTC/satoshis. Épargner en BTC grâce à des plans d'investissement automatisés (sans confier vos fonds à la plateforme).",
  },
  {
    question: "A partir de combien peut-on acheter sur BitPayFlex ?",
    answer:
      "Lightning Network : À partir de 100 XOF (idéal pour les micro-transactions). On-Chain : À partir de 6 500 XOF (pour les montants plus importants).",
  },
  {
    question: "Comment effectuer un achat/vente sur BitPayFlex ?",
    answer:
      "Pour acheter du BTC : Renseignez : Pays, Réseau Mobile Money (MTN/Moov/Celtis), Nom, Prénom, Email, Montant en XOF. Recevez un numéro de dépôt pour envoyer vos XOF. Indiquez votre adresse BTC (Lightning ou On-Chain) pour recevoir vos satoshis. Pour vendre du BTC : Renseignez les mêmes infos + votre numéro Mobile Money. Recevez une adresse BTC (ou un QR Code) pour envoyer vos fonds. Vos XOF seront crédités sur votre Mobile Money en ≤2 minutes.",
  },
  {
    question: "Quelle cryptomonnaies sont supportées sur BitPayFlex ?",
    answer:
      "BitPayFlex supporte uniquement le Bitcoin (BTC) et USDT (Tether) pour les transactions.",
  },
  {
    question: "Comment recharger mon forfait GMS sur BitPayFlex ?",
    answer:
      "Sélectionnez : Pays, Réseau (MTN/Moov/Celtis), Type de recharge (Internet, Appel, etc.). Entrez votre Nom, Prénom, Email, et le montant en XOF (converti automatiquement en BTC/sats). Recevez un QR Code ou une adresse Lightning/On-Chain pour envoyer vos BTC. Ajoutez le hash de transaction et votre numéro GSM. Votre recharge est activée en temps réel !",
  },
  {
    question: "Comment payer mon abonnement sur BitPayFlex ?",
    answer:
      "Choisissez le service (Netflix, Canal+) et la durée d'abonnement. Renseignez vos coordonnées (Email, Nom, Prénom) et le montant en XOF (converti en BTC). Envoyez vos BTC à l'adresse ou QR Code fourni. Ajoutez le hash de transaction et votre email lié à Netflix/Canal+. Votre abonnement est activé immédiatement après confirmation.",
  },
];

function ouvrirForm(mode) {
  router.push({ path: "/stepbuy", query: { type: mode } });
}

function toggleFaq(idx) {
  openFaq.value = openFaq.value === idx ? null : idx;
}

// Animation au scroll
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
          // Une fois l'animation déclenchée, on peut arrêter d'observer l'élément
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15, // Augmenté de 0.1 à 0.15 pour déclencher l'animation plus tôt
      rootMargin: "0px 0px -50px 0px", // Réduit de -100px à -50px pour déclencher l'animation plus tôt
    }
  );

  // Observer tous les éléments avec la classe .animate-on-scroll
  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    observer.observe(el);
  });
});
</script>

<style scoped>
.hugeicons--bitcoin-transaction {
  display: inline-block;
  width: 130px;
  height: 130px;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cg fill='none' stroke='%23ffd700' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.4' color='%23ffd700'%3E%3Cpath d='M16.977 19.5A9 9 0 0 0 10 3.223M16.977 19.5V16m0 3.5H20.5M7 4.516a9 9 0 0 0 7 16.261M7 4.516V8m0-3.484H3.5'/%3E%3Cpath d='M10.438 14.667V9.333m1.562 0V8m0 8v-1.333M10.438 12h3.124m0 0c.518 0 .938.448.938 1v.667c0 .552-.42 1-.937 1H9.5M13.563 12c.517 0 .937-.448.937-1v-.667c0-.552-.42-1-.937-1H9.5'/%3E%3C/g%3E%3C/svg%3E");
}

.hugeicons--file-bitcoin {
  display: inline-block;
  width: 130px;
  height: 130px;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cg fill='none' stroke='%23ffd700' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.4' color='%23ffd700'%3E%3Cpath d='M16.002 17.5h3.5m-3.5 0V15c0-.471 0-.707.146-.854c.147-.146.383-.146.854-.146h1m-2 3.5V20c0 .471 0 .707.146.854c.147.146.383.146.854.146h1m1.5-3.5c.828 0 1.5-.784 1.5-1.75S20.33 14 19.502 14h-1.5m1.5 3.5c.828 0 1.5.784 1.5 1.75S20.33 21 19.502 21h-1.5m0 0v1m0-8v-1'/%3E%3Cpath d='M13 22h-2.273c-3.26 0-4.892 0-6.024-.798a4.1 4.1 0 0 1-.855-.805C3 19.331 3 17.797 3 14.727v-2.545c0-2.963 0-4.445.469-5.628c.754-1.903 2.348-3.403 4.37-4.113C9.095 2 10.668 2 13.818 2c1.798 0 2.698 0 3.416.252c1.155.406 2.066 1.263 2.497 2.35C20 5.278 20 6.125 20 7.818V10'/%3E%3Cpath d='M3 12a3.333 3.333 0 0 1 3.333-3.333c.666 0 1.451.116 2.098-.057A1.67 1.67 0 0 0 9.61 7.43c.173-.647.057-1.432.057-2.098A3.333 3.333 0 0 1 13 2'/%3E%3C/g%3E%3C/svg%3E");
}

.hugeicons--trade-up {
  display: inline-block;
  width: 130px;
  height: 130px;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cg fill='none' stroke='%23ffd700' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.4' color='%23ffd700'%3E%3Cpath d='M20 13V8h-5'/%3E%3Cpath d='m20 8l-5 5c-.883.883-1.324 1.324-1.865 1.373q-.135.012-.27 0c-.541-.05-.982-.49-1.865-1.373s-1.324-1.324-1.865-1.373a1.5 1.5 0 0 0-.27 0c-.541.05-.982.49-1.865 1.373l-3 3'/%3E%3C/g%3E%3C/svg%3E");
}

/* Animations au scroll - Ajustement des transitions */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(
    20px
  ); /* Réduit de 30px à 20px pour un mouvement plus subtil */
  transition: opacity 0.8s ease-out, transform 0.8s ease-out; /* Augmenté de 0.6s à 0.8s */
  will-change: opacity, transform; /* Optimisation des performances */
}

.animate-on-scroll.animate-in {
  opacity: 1;
  transform: translateY(0);
}

/* Ajustement des délais pour les cartes */
.feature-card:nth-child(1) {
  transition-delay: 0.1s;
}
.feature-card:nth-child(2) {
  transition-delay: 0.2s;
}
.feature-card:nth-child(3) {
  transition-delay: 0.3s;
}

/* Ajustement des délais pour les étapes */
.step:nth-child(1) {
  transition-delay: 0.1s;
}
.step:nth-child(2) {
  transition-delay: 0.2s;
}
.step:nth-child(3) {
  transition-delay: 0.3s;
}

/* Ajustement des délais pour les cartes Bitcoin */
.card:nth-child(1) {
  transition-delay: 0.1s;
}
.card:nth-child(2) {
  transition-delay: 0.2s;
}
.card:nth-child(3) {
  transition-delay: 0.3s;
}

/* Ajustement des transitions pour chaque section */
.features,
.how-it-works,
.why-bitpayflex,
.savings-plan,
.why-bitcoin {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
  will-change: opacity, transform;
}

.features.animate-in,
.how-it-works.animate-in,
.why-bitpayflex.animate-in,
.savings-plan.animate-in,
.why-bitcoin.animate-in {
  opacity: 1;
  transform: translateY(0);
}

/* Animation de la section hero */
.hero-section {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 1s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Animation de l'image Bitcoin */
.bitcoin-animation {
  position: relative;
  width: 100%;
  height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.bitcoin-img {
  width: 200px;
  height: 200px;
  animation: float 3s ease-in-out infinite, flash 3s ease-in-out infinite;
  filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
  position: relative;
  z-index: 1;
}

/* Effet de flottement */
@keyframes float {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  25% {
    transform: translateY(-15px) rotate(5deg);
  }
  50% {
    transform: translateY(0) rotate(0deg);
  }
  75% {
    transform: translateY(15px) rotate(-5deg);
  }
}

/* Effet de flash */
@keyframes flash {
  0%,
  100% {
    filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
  }
  25% {
    filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8));
  }
  50% {
    filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
  }
  75% {
    filter: drop-shadow(0 0 30px rgba(255, 215, 0, 0.9));
  }
}

/* Effet de particules */
.bitcoin-animation::before,
.bitcoin-animation::after {
  content: "";
  position: absolute;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(
    circle at center,
    rgba(255, 215, 0, 0.3) 0%,
    rgba(255, 215, 0, 0.2) 30%,
    rgba(255, 215, 0, 0.1) 50%,
    transparent 70%
  );
  animation: pulse 3s ease-in-out infinite;
  pointer-events: none;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.bitcoin-animation::after {
  animation-delay: 1.5s;
  width: 250px;
  height: 250px;
  background: radial-gradient(
    circle at center,
    rgba(255, 215, 0, 0.2) 0%,
    rgba(255, 215, 0, 0.1) 40%,
    transparent 70%
  );
}

@keyframes pulse {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.3;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.2);
    opacity: 0.5;
  }
}

.faq-section {
  background: #0b132b;
  width: 100%;
  box-sizing: border-box;
  color: #f5f5f5;
}

.faq-section .section-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 20px;
  width: 100%;
  box-sizing: border-box;
}

.faq-section h2 {
  text-align: center;
  font-family: "Orbitron", sans-serif;
  font-size: 32px;
  margin-bottom: 40px;
  width: 100%;
}

.faq-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
  width: 100%;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
}

.faq-item {
  background-color: #1c2541;
  border: 1px solid #2e3a59;
  padding: 20px;
  border-radius: 12px;
  font-size: 16px;
  color: #f5f5f5;
  transition: all 0.3s ease;
  cursor: pointer;
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 10px;
}

.faq-item:hover {
  border-color: #ffd700;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 215, 0, 0.1);
}

.faq-question {
  display: flex;
  align-items: center;
  gap: 15px;
  font-weight: 500;
  color: #f5f5f5;
  font-size: 18px;
}

.faq-item span {
  color: #ffd700;
  font-weight: bold;
  font-size: 24px;
  transition: transform 0.3s ease;
}

.faq-item.active span {
  transform: rotate(45deg);
}

.faq-content {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 15px;
  color: #cfcfcf;
  margin-top: 0;
  padding-left: 39px;
  line-height: 1.6;
}

.faq-item.active .faq-content {
  max-height: 500px;
  opacity: 1;
  margin-top: 15px;
}

.faq-item.active {
  background-color: #1c2541;
  border-color: #ffd700;
}

@media (max-width: 768px) {
  .faq-grid {
    grid-template-columns: 1fr;
  }

  .faq-item {
    padding: 15px;
  }

  .faq-question {
    font-size: 16px;
  }

  .faq-content {
    font-size: 14px;
    padding-left: 34px;
  }
}
</style>
