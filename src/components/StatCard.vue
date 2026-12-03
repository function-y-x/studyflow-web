<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  note: { type: String, default: '' },
  icon: { type: String, required: true },
  tone: { type: String, default: 'blue' },
})
</script>

<template>
  <article class="stat-card">
    <span :class="['stat-icon', `tone-${tone}`]"><AppIcon :name="icon" :size="21" /></span>
    <div>
      <p>{{ label }}</p>
      <strong>{{ value }}</strong>
      <small>{{ note }}</small>
    </div>
  </article>
</template>
