<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, required: true },
  size: { type: Number, default: 132 },
})

const radius = 48
const circumference = 2 * Math.PI * radius
const offset = computed(() => circumference - (circumference * props.value) / 100)
</script>

<template>
  <div class="progress-ring" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg viewBox="0 0 120 120" role="img" :aria-label="`完成率 ${value}%`">
      <circle class="ring-track" cx="60" cy="60" :r="radius" />
      <circle
        class="ring-value"
        cx="60"
        cy="60"
        :r="radius"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="offset"
      />
    </svg>
    <span
      ><strong>{{ value }}%</strong><small>本周完成</small></span
    >
  </div>
</template>
