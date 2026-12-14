<script>
import { RouterView } from "vue-router";
import { ref } from "vue";

export default {
  name: "App",
  components: {
    RouterView,
  },
  setup() {
    const isLoading = ref(false);
    return { isLoading };
  },
};
</script>

<template>
  <div class="app-container">
    <div v-if="isLoading" class="loading-overlay">
      <div class="loading-content">
        <div class="loading-spinner"></div>
        <div class="loading-text">Chargement...</div>
      </div>
    </div>
    <transition name="fade" mode="out-in">
      <RouterView />
    </transition>
  </div>
</template>

<style>
/* Styles globaux */
:root {
  --bleu-nuit: #0b132b;
  --bleu-profond: #1c2541;
  --blanc-casse: #f5f5f5;
  --or-vif: #ffd700;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Orbitron", sans-serif;
  background-color: var(--bleu-nuit);
  color: var(--blanc-casse);
  line-height: 1.6;
  font-size: 16px;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  cursor: pointer;
  border: none;
  outline: none;
}

img {
  max-width: 100%;
  height: auto;
}

/* Transitions simplifiées */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Loading overlay */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(11, 19, 43, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(4px);
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(255, 215, 0, 0.3);
  border-radius: 50%;
  border-top-color: var(--or-vif);
  animation: spin 0.8s ease-in-out infinite;
  box-shadow: 0 0 15px rgba(255, 215, 0, 0.3);
}

.loading-text {
  color: var(--or-vif);
  font-family: "Orbitron", sans-serif;
  font-size: 0.9rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}
</style>
