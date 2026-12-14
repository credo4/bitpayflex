<template>
  <div class="page-wrapper">
    <HeadNavbar />
    <div class="refferal-container">
      <section class="banner">
        <img
          src="/src/assets/images/RefferalBanner.jpg"
          alt="Refferal Banner"
          class="banner-image"
        />
        <h1>
          Gagnez jusqu'à 30% de bonus <br />en parrainant vos amis sur
          BitPayFlex !
        </h1>
        <p>
          Recevez des récompenses en satoshis à chaque transaction de vos
          filleuls, pendant 12 mois.
        </p>
        <button class="cta-btn" @click="becomeAmbassador">
          Devenir Ambassadeur
        </button>
      </section>

      <section class="section">
        <h2>Comment ça marche ?</h2>
        <div class="steps">
          <div class="step">
            <div class="step-number">01</div>
            <h4>Partagez votre lien personnel</h4>
            <p>
              Envoyez votre lien de parrainage à vos amis pour les inviter à
              rejoindre BitPayFlex.
            </p>
          </div>
          <div class="step">
            <div class="step-number">02</div>
            <h4>Vos filleuls s'inscrivent et activent un plan</h4>
            <p>
              Ils créent un compte et choisissent un plan d'épargne Bitcoin
              (Intermédiaire ou Baleine).
            </p>
          </div>
          <div class="step">
            <div class="step-number">03</div>
            <h4>Vous gagnez des bonus !</h4>
            <p>
              Chaque mois, recevez un pourcentage de leurs transactions en
              satoshis directement sur votre tableau de bord.
            </p>
          </div>
        </div>
      </section>

      <section class="faq">
        <h3>FAQ Parrainage</h3>

        <div class="faq-item">
          <h4>
            Puis-je recommander BitPayFlex à des amis qui résident hors de mon
            pays? ?
          </h4>
          <p>Oui, vous pouvez recommander BitPayFlex à tous vos amis !</p>
        </div>

        <div class="faq-item">
          <h4>
            Comment le programme de parrainage se déroule t-il sur BitPayFlex?
          </h4>
          <p>
            Le programme de parrainage rémunère jusqu'à un tiers de la
            commission perçue par StackinSat. Cette récompense est payée en
            bitcoins ou en euro selon une fréquence mensuelle ou trimestrielle
            (en fonction du volume réalisé). Le programme parrainage permet de
            réduire la commission perçue par StackinSat seulement si vous êtes
            déjà client.
          </p>
        </div>

        <div class="faq-item">
          <h4>
            Une commission de 20% (ou 33% si vous êtes Stacker) est elle
            prélevée sur les frais d'activation d'un PEB INTERMEDIAIRE (PEB
            BALEINE) ?
          </h4>
          <p>Évidemment !</p>
        </div>
      </section>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import HeadNavbar from "../HeadNavbar.vue";
import Footer from "../Footer.vue";
// You can add reactive data or functions here later if needed.
const becomeAmbassador = () => {
  alert("Button Clicked! Implement ambassador logic here.");
  // TODO: Implement actual logic for becoming an ambassador
};
</script>

<style scoped>
.page-wrapper {
  /* Add any styles for the overall page wrapper here if needed */
}

.refferal-container {
  display: flex;
  flex-direction: column;
}
.banner {
  background: linear-gradient(135deg, #0b132b, #000a2b);
  text-align: center;
  padding: 60px 20px;
}

.banner-image {
  max-width: 100%; /* Ensure image is responsive */
  height: 400px;
  width: 800px;
  margin-bottom: 20px; /* Add some space below the image */
  border-radius: 10px; /* Optional: match other styles */
  object-fit: cover; /* Crop image to fit dimensions without distortion */
}

.banner h1 {
  font-family: "Orbitron", sans-serif;
  font-size: 2.5rem;
  color: #ffd700;
  margin-bottom: 10px;
}
.banner p {
  font-size: 1.1rem;
  color: #cfcfcf;
  margin-bottom: 20px;
}
.cta-btn {
  background-color: #ffd700;
  color: #0b132b;
  padding: 12px 24px;
  border: none;
  border-radius: 10px;
  font-family: "Orbitron", sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.cta-btn:hover {
  background-color: #ffc300;
}
.section {
  background-color: #1c2541;
  color: #f5f5f5;
  padding: 60px 20px;
  text-align: center;
}
.section h2 {
  font-family: "Orbitron", sans-serif;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #ffd700;
}
.steps {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 40px;
}
.step {
  max-width: 300px;
  background-color: #0b132b;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #ffd70044;
}
.step:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 20px rgba(255, 215, 0, 0.2);
}
.step-number {
  font-size: 3rem;
  color: #ffd700;
  margin-bottom: 20px;
  font-family: "Orbitron", sans-serif;
}
.step h4 {
  font-family: "Orbitron", sans-serif;
  font-size: 1.5rem;
  color: #f5f5f5;
  margin-bottom: 15px;
}
.step p {
  font-family: "Roboto", sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #cfcfcf;
  margin: 0;
}
.faq {
  background: linear-gradient(135deg, #1c2541, #0b132b);
  color: #f5f5f5;
  padding: 40px 20px;
  text-align: center; /* Center content */
}

.faq h3 {
  font-family: "Orbitron", sans-serif;
  font-size: 2rem;
  margin-bottom: 30px;
  color: #f5f5f5; /* Title color */
  text-align: center; /* Center title */
}

.faq-item {
  background-color: rgba(11, 19, 43, 0.7); /* Darker background for items */
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  border-left: 4px solid #ffd700; /* Highlight border */
  text-align: left; /* Left align text within items */
  max-width: 800px; /* Limit width for readability */
  margin-left: auto; /* Center the items */
  margin-right: auto; /* Center the items */
}

.faq-item h4 {
  font-family: "Orbitron", sans-serif; /* Consistent font for questions */
  font-size: 1.2rem;
  color: #ffd700; /* Highlight color for questions */
  margin-bottom: 10px;
}

.faq-item p {
  font-family: "Roboto", sans-serif; /* Consistent font for answers */
  font-size: 1rem;
  line-height: 1.6;
  color: #cfcfcf; /* Answer color */
  margin: 0;
}

/* Removed image-specific styles and related responsive adjustments */
/*
.faq-image-desktop, .faq-image-mobile, .faq ul, .faq li, .faq li h4, .faq li h4::before, .faq li p {} 
@media (max-width: 1024px) { } 
*/

@media (max-width: 768px) {
  .banner-image {
    height: 300px;
    width: 100%;
    object-fit: cover;
  }

  .banner h1 {
    font-size: 2rem;
  }

  .banner p {
    font-size: 1rem;
  }

  .section h2 {
    font-size: 2rem;
  }

  .faq h3 {
    font-size: 1.8rem;
  }

  .faq-item h4 {
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .banner h1 {
    font-size: 1.8rem;
  }

  .banner p {
    font-size: 0.9rem;
  }

  .steps .step {
    max-width: 100%;
  }
}
</style>
