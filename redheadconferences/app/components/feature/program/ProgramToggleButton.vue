
<script setup lang="ts">
  const props = defineProps<{ sessionId: string }>()
  const { inProgram, toggle, isHydrated } = useMyProgram()

  const saved = computed(() => isHydrated.value && inProgram(props.sessionId))
</script>

<template>
  <button
    class="button"
    :class="{'button-saved': saved}"
    :disabled="!isHydrated"
    :data-program-toggle="props.sessionId"
    @click="toggle(props.sessionId)"
  >
    {{ saved ? 'Gespeichert' : 'Speichern' }}
  </button>
</template>
