<template>
  <div class="about-container">
    <HeadNavbar />
    <!-- Hero Section -->
    <section class="hero-section" :class="{ 'fade-in': isVisible }">
      <div class="hero-content">
        <h1>À propos de <span class="highlight">BitPayFlex</span></h1>
        <p class="subtitle">
          Révolutionner les Transactions de Bitcoin en Afrique
        </p>
        <div class="lightning-divider">
          <span class="lightning-icon">⚡</span>
        </div>
      </div>
    </section>

    <!-- Vision & Philosophie en format texte simple -->
    <section class="about-description animate-on-scroll">
      <p>
        Chez <strong>BitPayFlex</strong>, nous croyons que l'Afrique mérite
        mieux. Un avenir financier plus libre, plus indépendant, plus
        transparent. Un avenir où la souveraineté monétaire n'est plus un rêve
        mais une réalité. C'est pourquoi nous avons créé BitPayFlex — une
        plateforme innovante, inclusive et résolument afro-centrée, qui utilise
        le pouvoir du Bitcoin pour propulser une nouvelle ère économique sur le
        continent.
      </p>

      <p>
        Notre mission est claire : rendre le Bitcoin utile, accessible et
        rentable pour chaque Africain, peu importe son niveau ou son revenu.
        Nous mettons la puissance du numérique au service d'une monnaie
        universelle, résistante à l'inflation et à la censure.
      </p>

      <p>
        BitPayFlex offre des services de paiement instantanés en Bitcoin via
        Lightning ou Onchain, pour régler vos forfaits mobiles, abonnements ou
        autres services essentiels. Nous proposons également une place d'échange
        P2P avec des canaux locaux comme MTN MoMo, Moov Money ou Celtiis Cash,
        ainsi que des plans d'investissement structurés, gratuits ou premium,
        adaptés à tous.
      </p>

      <p>
        Nous rêvons d'un continent où chaque citoyen peut stocker sa richesse
        dans un actif numérique mondialement reconnu, rare, décentralisé et
        transparent : le Bitcoin. Notre vision, c'est celle d'une Afrique
        connectée à l'économie mondiale, mais émancipée dans ses décisions
        monétaires. BitPayFlex est notre contribution concrète à cette vision.
      </p>

      <p>
        <strong>Notre mot d'ordre :</strong>
        <em>Révolutionner l'Afrique par le Bitcoin</em>. Ce n'est pas un slogan.
        C'est un engagement. Un engagement envers une monnaie unique, puissante,
        résistante et sécurisée — taillée pour l'Afrique, née pour briser les
        chaînes de la dépendance économique et libérer le potentiel de notre
        jeunesse.
      </p>

      <p>
        BitPayFlex, c'est plus qu'une plateforme. C'est un mouvement. C'est
        l'espoir d'un futur économique africain souverain, grâce à la force du
        Bitcoin.
      </p>
    </section>

    <!-- Mission Section -->
    <!-- <section class="mission-section animate-on-scroll">
      <div class="section-content">
        <h2>Notre <span class="highlight">Mission</span></h2>
        <p>
          BitPayFlex vise à combler le fossé entre les cryptomonnaies et les
          besoins financiers quotidiens en Afrique. Nous nous engageons à rendre
          le Bitcoin accessible à tous, indépendamment des connaissances
          techniques, tout en fournissant des solutions innovantes pour les
          transactions financières quotidiennes et les investissements à long
          terme.
        </p>
        <div class="mission-cards">
          <div class="mission-card">
            <div class="icon-container">⚡</div>
            <h3>Accessibilité</h3>
            <p>
              Rendre les cryptomonnaies accessibles à tous les utilisateurs,
              quel que soit leur niveau technique
            </p>
          </div>
          <div class="mission-card">
            <div class="icon-container">🔄</div>
            <h3>Flexibilité</h3>
            <p>
              Offrir plusieurs options pour acheter, vendre et utiliser le
              Bitcoin
            </p>
          </div>
          <div class="mission-card">
            <div class="icon-container">🛡️</div>
            <h3>Sécurité</h3>
            <p>
              Garantir des transactions sécurisées tout en maintenant le
              contrôle des fonds par l'utilisateur
            </p>
          </div>
        </div>
      </div>
    </section> -->

    <!-- Services Section -->
    <!-- <section class="services-section animate-on-scroll">
      <div class="section-content">
        <h2>Nos <span class="highlight">Services</span></h2>
        <div class="services-grid">
          <div class="service-card">
            <h3>Trading BTC</h3>
            <p>
              Achetez et vendez du Bitcoin via le réseau Lightning ou les
              transactions Onchain avec intégration du mobile money pour les
              réseaux MTN, Moov et Celtis.
            </p>
            <div class="card-icon">💱</div>
          </div>
          <div class="service-card">
            <h3>Paiement de Services</h3>
            <p>
              Utilisez votre Bitcoin pour payer des services mobiles, des
              forfaits internet, des abonnements TV comme Canal+ et Netflix, et
              plus encore.
            </p>
            <div class="card-icon">📱</div>
          </div>
          <div class="service-card">
            <h3>Plans d'Investissement</h3>
            <p>
              Accédez à des plans d'investissement Bitcoin personnalisés avec
              l'accompagnement d'experts pour vous aider à construire et gérer
              votre portefeuille de cryptomonnaies.
            </p>
            <div class="card-icon">📈</div>
          </div>
        </div>
      </div>
    </section> -->

    <!-- How it Works Section -->
    <!-- <section class="how-it-works-section animate-on-scroll">
      <div class="section-content">
        <h2>Comment ça <span class="highlight">Fonctionne</span></h2>
        <div class="steps-container">
          <div class="step">
            <div class="step-number">1</div>
            <div class="step-content">
              <h3>Sélectionnez le Service</h3>
              <p>
                Choisissez entre l'achat/vente de BTC, le paiement de services
                ou l'accès aux plans d'investissement
              </p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">2</div>
            <div class="step-content">
              <h3>Entrez les Détails</h3>
              <p>
                Fournissez les informations nécessaires comme le pays, le réseau
                et les coordonnées
              </p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">3</div>
            <div class="step-content">
              <h3>Finalisez la Transaction</h3>
              <p>
                Suivez le processus guidé pour compléter votre transaction en
                toute sécurité
              </p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">4</div>
            <div class="step-content">
              <h3>Recevez la Confirmation</h3>
              <p>
                Obtenez une confirmation immédiate de votre transaction et de la
                livraison du service
              </p>
            </div>
          </div>
        </div>
        <div class="note-box">
          <h4>Pas de Portefeuille Requis</h4>
          <p>
            BitPayFlex ne détient pas vos fonds. Vous gardez le contrôle total
            de votre Bitcoin à tout moment. Pour l'achat/vente, nous facilitons
            la transaction entre vous et le marché. Pour les plans
            d'investissement, nous fournissons des conseils tout en vous
            laissant garder vos actifs dans votre portefeuille préféré.
          </p>
        </div>
      </div>
    </section> -->

    <!-- CTA Section -->
    <section class="cta-section animate-on-scroll">
      <div class="section-content">
        <h2>Prêt à <span class="highlight">Commencer ?</span></h2>
        <p>Découvrez l'avenir des transactions financières avec BitPayFlex</p>
        <div class="cta-buttons">
          <router-link
            :to="{ path: '/stepbuy', query: { type: 'mode' } }"
            class="cta-button primary"
            >Explorer les Services</router-link
          >
          <router-link to="/invest" class="cta-button secondary"
            >Plans d'Investissement</router-link
          >
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import HeadNavbar from "../HeadNavbar.vue";
import Footer from "../Footer.vue";

const isVisible = ref(false);

onMounted(() => {
  isVisible.value = true;

  // Animation on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    observer.observe(el);
  });
});
</script>

<style scoped>
/* Base Styles */
.about-container {
  background-color: #0b132b;
  color: #f5f5f5;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

h1,
h2,
h3,
h4 {
  font-family: "Orbitron", sans-serif;
  margin: 0;
}

h1 {
  font-size: 48px;
  font-weight: bold;
  letter-spacing: 1px;
}

h2 {
  font-size: 36px;
  margin-bottom: 30px;
  position: relative;
}

h3 {
  font-size: 24px;
  margin-bottom: 16px;
}

p {
  font-family: "Code Source Pro", sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: #cfcfcf;
}

.highlight {
  color: #ffd700;
  position: relative;
}

.highlight::after {
  content: "";
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #ffd700;
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.highlight:hover::after {
  transform: scaleX(1);
}

.section-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 24px;
}

/* Hero Section */
.hero-section {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: linear-gradient(
      to bottom,
      rgba(11, 19, 43, 0.6),
      rgba(11, 19, 43, 0.9)
    ),
    url("../../assets/images/Aboutbanniere.png") center/cover;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 1s ease, transform 1s ease;
}

.hero-section.fade-in {
  opacity: 1;
  transform: translateY(0);
}

.hero-content {
  max-width: 800px;
  padding: 0 24px;
}

.subtitle {
  font-size: 20px;
  margin-top: 16px;
  font-family: "Orbitron", sans-serif;
  font-weight: 300;
  text-align: center;
  width: 100%;
  display: block;
}

.lightning-divider {
  margin: 40px auto 0;
  width: 100px;
  height: 2px;
  background-color: #ffc300;
  position: relative;
}

.lightning-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 24px;
  background-color: #0b132b;
  padding: 0 16px;
}

/* About Description Section */
.about-description {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
  background-color: #0b132b;
  color: #f5f5f5;
  opacity: 1; /* Ensure content is visible by default */
}

.about-description p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 2rem;
  text-align: justify;
  color: #cfcfcf;
}

.about-description strong {
  color: #ffd700;
  font-weight: 600;
}

.about-description em {
  color: #ffd700;
  font-style: normal;
  font-weight: 500;
}

/* Mission Section */
.mission-section {
  background-color: #1c2541;
  padding: 4rem 2rem;
  border-top: 1px solid #ffd70044;
  border-bottom: 1px solid #ffd70044;
  opacity: 1; /* Ensure content is visible by default */
}

.section-content {
  max-width: 1200px;
  margin: 0 auto;
}

.section-content h2 {
  color: #f5f5f5;
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 2rem;
}

.section-content h2 .highlight {
  color: #ffd700;
}

.section-content > p {
  color: #cfcfcf;
  font-size: 1.1rem;
  line-height: 1.8;
  text-align: center;
  max-width: 800px;
  margin: 0 auto 3rem;
}

.mission-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.mission-card {
  background-color: #0b132b;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #ffd70044;
}

.mission-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(255, 215, 0, 0.2);
}

.icon-container {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #ffd700;
}

.mission-card h3 {
  color: #ffd700;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.mission-card p {
  color: #cfcfcf;
  font-size: 1rem;
  line-height: 1.6;
}

/* Services Section */
.services-section {
  background-color: #0b132b;
  padding: 4rem 2rem;
  opacity: 1; /* Ensure content is visible by default */
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.service-card {
  background-color: #1c2541;
  border-radius: 12px;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #ffd70044;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(255, 215, 0, 0.2);
}

.service-card h3 {
  color: #ffd700;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.service-card p {
  color: #cfcfcf;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.card-icon {
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  font-size: 2rem;
  color: #ffd70044;
}

/* How it Works Section */
.how-it-works-section {
  background-color: #1c2541;
}

.steps-container {
  display: flex;
  flex-direction: row;
  /* gap: 48px; */
  max-width: 800px;
  margin: 0 auto;
}

.step {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.step-number {
  background-color: #ffd700;
  color: #0b132b;
  width: 48px;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  font-family: "Orbitron", sans-serif;
  font-size: 24px;
  font-weight: bold;
  flex-shrink: 0;
}

.step-content {
  text-align: left;
}

.note-box {
  background-color: rgba(11, 19, 43, 0.7);
  border-radius: 12px;
  padding: 24px;
  margin-top: 48px;
  border-left: 4px solid #ffd700;
}

/* CTA Section */
.cta-section {
  background: linear-gradient(to bottom, #0b132b, #1c2541);
  text-align: center;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 32px;
  flex-wrap: wrap;
}

.cta-button {
  font-family: "Orbitron", sans-serif;
  text-transform: uppercase;
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 1px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.cta-button.primary {
  background-color: #ffd700;
  color: #0b132b;
}

.cta-button.primary:hover {
  background-color: #ffc300;
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(255, 215, 0, 0.3);
}

.cta-button.secondary {
  background-color: transparent;
  color: #ffd700;
  border: 2px solid #ffd700;
}

.cta-button.secondary:hover {
  background-color: rgba(255, 215, 0, 0.1);
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(255, 215, 0, 0.1);
}

/* Animation Classes */
.animate-on-scroll {
  opacity: 1; /* Start visible */
  transform: translateY(0); /* Start at normal position */
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive Styles */
@media (max-width: 768px) {
  h1 {
    font-size: 36px;
  }

  h2 {
    font-size: 28px;
  }

  .section-content {
    padding: 60px 16px;
  }

  .mission-cards,
  .services-grid {
    grid-template-columns: 1fr;
  }

  .step {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .step-content {
    text-align: center;
  }

  .about-description,
  .mission-section,
  .services-section {
    padding: 2rem 1rem;
  }

  .section-content h2 {
    font-size: 2rem;
  }

  .about-description p {
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .hero-section {
    height: 350px;
  }

  h1 {
    font-size: 32px;
  }

  .subtitle {
    font-size: 18px;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>
