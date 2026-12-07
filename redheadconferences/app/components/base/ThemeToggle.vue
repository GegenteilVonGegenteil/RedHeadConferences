<script setup lang="ts">
const { theme } = useTheme();
</script>

<template>
  <ClientOnly>
    <select id="themes" v-model="theme" name="theme" aria-label="Theme Toggle">
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  </ClientOnly>
</template>
