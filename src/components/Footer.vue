<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-logo">
        <img
          src="../assets/images/logoBTC.png"
          alt="BitPayFlex"
          class="logo-img"
        />
        <h1 class="logo-text">BitPayFlex</h1>
      </div>
      <div class="footer-links">
        <div>
          <h4>A PROPOS</h4>
          <ul>
            <li><RouterLink to="/about">À propos</RouterLink></li>
            <li>
              <RouterLink
                :to="{ path: '/', hash: '#faq' }"
                @click.native="handleFooterHash('faq')"
                >FAQs</RouterLink
              >
            </li>
            <li><RouterLink to="/rights">Exercez vos droits</RouterLink></li>
          </ul>
        </div>
        <div>
          <h4>SERVICES</h4>
          <ul>
            <li>
              <RouterLink :to="{ path: '/stepbuy', query: { type: 'btc' } }"
                >Achat/Vente Bitcoin</RouterLink
              >
            </li>
            <li>
              <RouterLink :to="{ path: '/stepbuy', query: { type: 'service' } }"
                >Payer vos services</RouterLink
              >
            </li>
            <li><RouterLink to="/invest">Investir en Bitcoin</RouterLink></li>
          </ul>
        </div>
        <div>
          <h4>INVESTISSEMENT</h4>
          <ul>
            <li><RouterLink to="/auth">Plan d’épargne</RouterLink></li>
            <li>
              <RouterLink
                :to="{ path: '/', hash: '#referral' }"
                @click.native="handleFooterHash('referral')"
                >Parrainage</RouterLink
              >
            </li>
            <li><RouterLink to="/simulation">Simuler Bitcoin</RouterLink></li>
          </ul>
        </div>
        <div>
          <h4>SUIVEZ-NOUS</h4>
          <div class="socials">
            <a
              href="https://facebook.com"
              class="social"
              target="_blank"
              aria-label="Facebook"
            >
              <img src="../assets/images/icone_facebook.svg" alt="" />
            </a>
            <a
              href="https://youtube.com"
              class="social"
              target="_blank"
              aria-label="YouTube"
            >
              <img src="../assets/images/icone_youtube.svg" alt="" />
            </a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        copyright© 2024-2025 credobtc
        <RouterLink to="/privacy-policy">CGU –Privacy Policy</RouterLink>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

function handleFooterHash(hash) {
  // Si déjà sur la home, scroll fluide
  if (route.path === "/") {
    setTimeout(() => {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  }
  // Sinon, navigation puis scroll (le scrollBehavior du router peut aussi gérer ça)
}
</script>
<style scoped>
.footer {
  background-color: var(--bleu-profond);
  color: var(--blanc-casse);
  padding: 3rem 1.5rem;
  font-family: "Orbitron", sans-serif;
  text-align: center;
  border-radius: 60px 60px 0 0;
}
.footer-content {
  max-width: 1200px;
  margin: auto;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 20px;
  color: var(--or-vif);
  margin-bottom: 30px;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 30px;
  font-family: "Source Code Pro", monospace;
}

.footer-links h4 {
  color: #ffd700;
  font-family: "Orbitron", sans-serif;
  margin-bottom: 10px;
  font-size: 16px;
}

.footer-links ul {
  list-style: none;
  padding: 0;
  font-size: 14px;
}

.footer-links ul li {
  margin-bottom: 8px;
}

.footer-links ul li a {
  color: #cfcfcf;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-links ul li a:hover {
  color: #ffd700;
}

.footer-bottom {
  margin-top: 30px;
  font-size: 12px;
  border-top: 1px solid #2e3a59;
  padding-top: 10px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  font-family: "Source Code Pro", monospace;
}

.footer-bottom a {
  color: #ffd700;
  text-decoration: none;
}

.social-note {
  color: #f5f5f5;
  font-weight: bold;
}

@media (max-width: 768px) {
  .footer {
    text-align: center;
    justify-content: center;
  }
  .footer-logo {
    justify-content: center;
  }
  .socials {
    justify-content: center;
  }
  .footer-links {
    flex-direction: column;
    gap: 20px;
  }
  .footer-bottom {
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }
}
</style>
