
<script setup>
import { useAnnouncer } from "~/composables/useAnnouncer";

const { announcement } = useAnnouncer();

useHead({
    title: 'Redhead Conferences | FrontendNow',
    htmlAttrs: {
        lang: 'de',
    },
})
</script>

<template>
    <div>
        <div
            class="sr-only"
            role="status"
            aria-live="polite"
            aria-atomic="true"
        >{{ announcement }}</div>

        <NuxtLayout>
            <main class="page-content">
                <NuxtPage />
            </main>
        </NuxtLayout>
      </div>
</template>
