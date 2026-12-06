
<script setup lang="ts">
import { ref, nextTick } from "vue";
import { useAnnouncer } from "~/composables/useAnnouncer";

const { announcement } = useAnnouncer();
const pageContent = ref<HTMLElement | null>(null);

const nuxtApp = useNuxtApp();

nuxtApp.hook("page:finish", async () => {
    await nextTick();

    const heading = pageContent.value?.querySelector("h1");

    if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus();
    }
});

useHead({
    title: 'Redhead Conferences | FrontendNow',
    htmlAttrs: {
        lang: 'de',
    },
});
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
            <main
                ref="pageContent"
                class="page-content"
            >
                <NuxtPage />
            </main>
        </NuxtLayout>
    </div>
</template>
