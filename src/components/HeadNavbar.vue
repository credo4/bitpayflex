<template>
  <header>
    <div class="navbar">
      <div class="logo-container">
        <RouterLink to="/">
          <img
            src="../assets/images/logoBTC.png"
            alt="BitPayFlex"
            class="logo-img"
          />
          <h1 class="logo-text">BitPayFlex</h1>
        </RouterLink>
      </div>

      <button class="mobile-menu-btn" @click="toggleMobileMenu">
        <i :class="menuOpen ? 'fas fa-times' : 'fas fa-bars'"></i>
      </button>

      <div :class="['nav-links', { active: menuOpen }]">
        <RouterLink
          :to="{ path: '/stepbuy', query: { type: 'mode' } }"
          class="nav-link"
          @click="closeMenu"
        >
          <i class="fas fa-exchange-alt"></i>
          Faire un Paiement
        </RouterLink>
        <RouterLink to="/invest" class="nav-link" @click="closeMenu">
          <i class="fas fa-chart-line nav-icon"></i>
          Investir BTC
        </RouterLink>
        <a href="/Refferal" class="nav-link" @click="handleReferralClick">
          <i class="fas fa-user-plus nav-icon"></i>
          Inviter un ami
        </a>
        <div class="contact">
          <button class="nav-contact" @click="handleContactClick">
            <i class="fas fa-envelope nav-icon"></i>
            Nous contacter
          </button>
          <ModalContact ref="contactModal" />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import ModalContact from "../components/ModalContact.vue";

const menuOpen = ref(false);
/** @type {import('vue').Ref<{ openModal: () => void } | null>} */
const contactModal = ref(null);
const router = useRouter();
const route = useRoute();

function toggleMobileMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenu() {
  menuOpen.value = false;
}
function handleContactClick() {
  closeMenu();
  contactModal.value?.openModal();
}

function handleReferralClick(e) {
  closeMenu();
  if (route.path !== "/") {
    e.preventDefault();
    router.push({ path: "/Refferal", hash: "#referral" });
  } else {
    setTimeout(() => {
      const el = document.getElementById("referral");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }
}
</script>

<style scoped>
/* Navbar */
header {
  background: var(--bleu-nuit);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  position: sticky;
  font-family: "Orbitron", sans-serif;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid rgba(255, 215, 0, 0.1);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.logo-container a {
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.logo-img {
  height: 48px;
  width: auto;
  filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.3));
}

.logo-text {
  font-family: "Orbitron", sans-serif;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--or-vif);
  margin: 0;
  letter-spacing: 1px;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
}

.nav-links {
  display: flex;
  gap: 1.2rem;
  align-items: center;
  font-family: "Orbitron", sans-serif;
}

.nav-link {
  text-decoration: none;
  color: var(--blanc-casse);
  font-family: "Orbitron", sans-serif;
  font-weight: 500;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.8rem 1rem;
  text-transform: uppercase;
  transition: all 0.3s ease;
  border-radius: 4px;
  position: relative;
}

.nav-contact {
  background-color: transparent;
  color: #ffd700;
  border: 2px solid #ffd700;
  padding: 8px 16px;
  border-radius: 10px;
  font-family: "Orbitron", sans-serif;
  font-size: 0.9rem;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.nav-contact:hover {
  background-color: #ffd700;
  color: #0b132b;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 215, 0, 0.3);
}

.nav-link:hover {
  color: var(--or-vif);
  background: rgba(28, 37, 65, 0.5);
}

.nav-link.active {
  color: var(--or-vif);
}

.nav-link::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background: var(--or-vif);
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 70%;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  font-size: 1.8rem;
  color: var(--or-vif);
  cursor: pointer;
  padding: 0.5rem;
}

.nav-contact {
  text-decoration: none;
  color: var(--or-vif);
  font-family: "Orbitron", sans-serif;
  font-weight: 500;
}

.nav-links.active {
  left: 0;
}
@media (max-width: 992px) {
  .navbar {
    padding: 0.8rem 1.5rem;
  }

  .nav-links {
    position: fixed;
    top: 72px;
    left: -100%;
    width: 100%;
    height: calc(100vh - 72px);
    background: var(--bleu-profond);
    flex-direction: column;
    gap: 0;
    transition: left 0.4s ease-out;
    padding: 2rem 0;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    z-index: 999;
  }

  .nav-links.active {
    left: 0;
  }

  .nav-link {
    width: 100%;
    padding: 1.2rem 2rem;
    border-bottom: 1px solid rgba(207, 207, 207, 0.1);
    justify-content: center;
  }

  .mobile-menu-btn {
    display: block;
  }
  .contact {
    padding: 30px 0 0 0;
    text-transform: uppercase;
    font-size: 1.5rem;
    text-align: center;
  }
  .nav-icon {
    margin-right: 0.5rem;
  }
  .nav-icon:hover {
    color: var(--or-vif);
  }

  .logo-text {
    font-size: 1.5rem;
  }
}
/* Styles pour le menu mobile */
/* @media screen and (max-width: 1024px) {
  .navbar {
    padding: 0.8rem 1.5rem;
    position: relative;
  }

  .mobile-menu-btn {
    display: block;
    z-index: 1002;
    position: relative;
  }

  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 80%;
    max-width: 400px;
    height: 100vh;
    background: var(--bleu-nuit);
    flex-direction: column;
    padding: 6rem 2rem 2rem;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: -5px 0 15px rgba(0, 0, 0, 0.3);
    z-index: 1001;
    box-sizing: border-box;
  }

  .nav-links.active {
    right: 0;
  }

  .nav-link {
    width: 100%;
    padding: 1rem;
    justify-content: flex-start;
    opacity: 0;
    transform: translateX(20px);
    transition: all 0.3s ease;
    text-align: left;
  }

  .nav-links.active .nav-link {
    opacity: 1;
    transform: translateX(0);
  }

  .nav-links.active .nav-link:nth-child(1) {
    transition-delay: 0.1s;
  }
  .nav-links.active .nav-link:nth-child(2) {
    transition-delay: 0.2s;
  }
  .nav-links.active .nav-link:nth-child(3) {
    transition-delay: 0.3s;
  }

  .contact {
    margin-top: 2rem;
    opacity: 0;
    transform: translateX(20px);
    transition: all 0.3s ease;
    transition-delay: 0.4s;
    width: 100%;
  }

  .nav-links.active .contact {
    opacity: 1;
    transform: translateX(0);
  }

  .nav-contact {
    display: block;
    padding: 1rem;
    text-align: center;
    background: rgba(255, 215, 0, 0.1);
    border-radius: 4px;
    color: var(--or-vif);
    text-decoration: none;
    font-family: "Orbitron", sans-serif;
    font-weight: 500;
    transition: all 0.3s ease;
    width: 100%;
  }

  .nav-contact:hover {
    background: rgba(255, 215, 0, 0.2);
  }
} */

/* Styles pour les très petits écrans */
/* @media screen and (max-width: 480px) {
  .navbar {
    padding: 0.8rem 1rem;
  }

  .logo-container {
    gap: 0.5rem;
  }

  .logo-text {
    font-size: 1.4rem;
  }

  .logo-img {
    height: 36px;
  }

  .nav-links {
    width: 100%;
    max-width: none;
    padding: 5rem 1.5rem 2rem;
  }

  .nav-link {
    padding: 0.8rem;
    font-size: 0.9rem;
  }

  .nav-contact {
    padding: 0.8rem;
    font-size: 0.9rem;
  }
} */

/* Styles pour les tablettes */
/* @media screen and (min-width: 481px) and (max-width: 1024px) {
  .navbar {
    padding: 0.8rem 2rem;
  }

  .logo-container {
    gap: 0.8rem;
  }

  .nav-links {
    padding: 6rem 2.5rem 2rem;
  }
} */
</style>
