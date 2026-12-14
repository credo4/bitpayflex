<template>
  <transition name="fade-scale">
    <div class="modal-backdrop" @click.self="fermer">
      <div class="modal-content">
        <slot />
        <button class="close-btn" @click="fermer">&times;</button>
      </div>
    </div>
  </transition>
</template>

<script setup>
const emit = defineEmits(["fermer"]);
function fermer() {
  emit("fermer");
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 100vw;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.modal-content {
  background: #0b132b;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
  max-width: 600px;
  width: 90%;
  position: relative;
  color: #f5f5f5;
  transform: scale(1);
  transition: transform 0.3s ease;
}

.close-btn {
  position: absolute;
  top: 12px;
  right: 16px;
  background: none;
  border: none;
  color: #ffd700;
  font-size: 1.8rem;
  cursor: pointer;
  line-height: 1;
}

/* Animation */
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.3s ease;
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
