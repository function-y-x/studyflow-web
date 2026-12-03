<script setup>
import AppShell from './components/AppShell.vue'
import ToastMessage from './components/ToastMessage.vue'
</script>

<template>
  <AppShell>
    <RouterView />
  </AppShell>
  <ToastMessage />
</template>
