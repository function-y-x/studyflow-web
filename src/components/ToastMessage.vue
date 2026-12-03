<script setup>
import { useStudyStore } from '../stores/study'
import AppIcon from './AppIcon.vue'

const store = useStudyStore()
</script>

<template>
  <Transition name="toast">
    <div
      v-if="store.toast.visible"
      :class="['toast-message', `toast-${store.toast.type}`]"
      role="status"
    >
      <AppIcon :name="store.toast.type === 'neutral' ? 'trash' : 'check'" :size="18" />
      {{ store.toast.message }}
    </div>
  </Transition>
</template>
