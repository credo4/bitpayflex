// @ts-nocheck
import { createRouter, createWebHistory } from "vue-router"; // Importation des fonctions de création de routeur
import Home from "../components/pages/Home.vue";
import Auth from "../components/pages/Auth.vue";
import Invest from "../components/pages/Invest.vue";
import InvestPage from "../components/pages/InvestPage.vue";
import AboutUs from "../components/pages/AboutUs.vue";
import Simulation from "../components/pages/Simulation.vue";
import Refferal from "../components/pages/Refferal.vue";

import { auth } from "../firebase"; // adapte le chemin si besoin

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home, // Associe la route "/" au composant Home.vue
  },
  {
    path: "/stepbuy",
    name: "TransactionForm",
    component: () => import("../components/Process/TransactionForm.vue"),
  },

  { path: "/auth", name: "Auth", component: Auth },
  { path: "/invest", name: "Invest", component: Invest },
  { path: "/auth/investPage", name: "InvestPage", component: InvestPage },
  { path: "/simulation", name: "Simulation", component: Simulation },
  { path: "/refferal", name: "Refferal", component: Refferal },
  {
    path: "/admin/dashboard",
    name: "AdminDashboard",
    component: () => import("../components/pages/AdminDashboard.vue"),

    // Ajoute une guard ici si besoin
  },
  { path: "/about", name: "about", component: AboutUs },

  // Ajoutez d'autres routes ici si nécessaire
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Si on a une position sauvegardée (retour arrière/avant), on l'utilise
    if (savedPosition) {
      return savedPosition;
    }
    // Sinon, on scroll instantanément vers le haut de la page
    return { top: 0, behavior: "auto" };
  },
});

// Gestion du chargement pendant la navigation
router.beforeEach((to, from, next) => {
  // Afficher le loader
  const app = document.querySelector(".app-container");
  if (app) {
    app.querySelector(".loading-overlay")?.classList.add("active");
  }

  const user = auth.currentUser;
  if (to.path.startsWith("/admin")) {
    if (!user) {
      next("/auth");
    } else if (user.email !== "credoambroise@gmail.com") {
      // Ou vérifie un champ custom claims si tu utilises Firebase Auth avancé
      next("/");
    } else {
      next();
    }
  } else {
    next();
  }
});

router.afterEach(() => {
  // Masquer le loader après un court délai pour assurer une transition fluide
  setTimeout(() => {
    const app = document.querySelector(".app-container");
    if (app) {
      app.querySelector(".loading-overlay")?.classList.remove("active");
    }
  }, 200); // Réduit à 200ms pour correspondre à la durée de transition
});

export default router;
