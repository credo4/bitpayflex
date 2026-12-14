<template>
  <div class="dashboard-card" :class="`card-${color}`">
    <div class="card-header">
      <div class="card-icon">
        <template v-if="isImageIcon">
          <img :src="icon" alt="icon" class="icon-img" />
        </template>
        <template v-else>
          <i :class="`fas fa-${icon}`"></i>
        </template>
      </div>
      <h3 class="card-title">{{ title }}</h3>
    </div>

    <div class="card-content">
      <div class="card-value">
        {{ formattedValue }}
        <span v-if="valueSuffix" class="value-suffix">{{ valueSuffix }}</span>
      </div>

      <div
        v-if="percentage !== null"
        class="card-trend"
        :class="`trend-${trend}`"
      >
        <i :class="trendIcon"></i>
        <i v-if="title === 'Cours BTC/XOF'" class="fab fa-btc btc-gold"></i>
        {{ Math.abs(percentage) }}%
      </div>
    </div>
    <div v-if="title === 'Cours BTC/XOF'" class="btc-sats-info">
      1 BTC = 100&nbsp;000&nbsp;000 sats
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  valueSuffix: {
    type: String,
    default: "",
  },
  icon: {
    type: String,
    required: true,
  },
  trend: {
    type: String,
    default: "neutral", // 'up', 'down', 'neutral'
    validator: (val) => ["up", "down", "neutral"].includes(val),
  },
  percentage: {
    type: Number,
    default: null,
  },
  color: {
    type: String,
    default: "gold", // 'gold' ou 'blue'
    validator: (val) => ["gold", "blue"].includes(val),
  },
});

const formattedValue = computed(() => {
  // Affichage spécial pour le cours BTC/XOF : si la valeur n'est pas un nombre ou <= 0, affiche "..."
  if (props.title === "Cours BTC/XOF") {
    const n = Number(
      props.value.toString().replace(/\s/g, "").replace(/,/g, "")
    );
    if (!n || isNaN(n) || n <= 0) return "...";
    return n.toLocaleString();
  }
  if (typeof props.value === "number") {
    return props.value.toLocaleString();
  }
  return props.value;
});

const trendIcon = computed(() => {
  switch (props.trend) {
    case "up":
      return "fas fa-arrow-up";
    case "down":
      return "fas fa-arrow-down";
    default:
      return "fas fa-minus";
  }
});

const isImageIcon = computed(() => {
  if (!props.icon) return false;
  // Check if icon is a URL or image file
  return (
    typeof props.icon === "string" &&
    (props.icon.startsWith("http") ||
      props.icon.startsWith("data:") ||
      props.icon.endsWith(".png") ||
      props.icon.endsWith(".jpg") ||
      props.icon.endsWith(".jpeg") ||
      props.icon.endsWith(".svg") ||
      props.icon.endsWith(".webp"))
  );
});
</script>

<style scoped>
.dashboard-card {
  background-color: var(--bleu-profond);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
  border: 1px solid transparent;
}

.dashboard-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.card-gold {
  border-color: var(--or-vif);
}

.card-blue {
  border-color: var(--bleu-nuit);
}

.card-header {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
}

.card-gold .card-icon {
  background-color: rgba(255, 215, 0, 0.2);
  color: var(--or-vif);
}

.card-blue .card-icon {
  background-color: rgba(28, 37, 65, 0.5);
  color: var(--blanc-casse);
}

.card-icon i {
  font-size: 18px;
}

.card-title {
  font-family: "Orbitron", sans-serif;
  font-size: 16px;
  color: var(--gris-clair);
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.card-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.card-value {
  font-family: "Orbitron", sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: var(--blanc-casse);
  line-height: 1;
}

.card-gold .card-value {
  color: var(--or-vif);
}

.value-suffix {
  font-size: 16px;
  color: var(--gris-clair);
  margin-left: 4px;
}

.card-trend {
  font-family: "Orbitron", sans-serif;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 12px;
}

.trend-up {
  color: #4caf50;
  background-color: rgba(76, 175, 80, 0.2);
}

.trend-down {
  color: #f44336;
  background-color: rgba(244, 67, 54, 0.2);
}

.trend-neutral {
  color: var(--gris-clair);
  background-color: rgba(207, 207, 207, 0.2);
}

.icon-img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.btc-gold {
  color: #ffd700;
  font-size: 18px;
  margin-left: 6px;
}

.btc-sats-info {
  font-size: 0.95em;
  color: #ffd700;
  margin-top: 8px;
  text-align: right;
  font-family: "Orbitron", sans-serif;
}
</style>
