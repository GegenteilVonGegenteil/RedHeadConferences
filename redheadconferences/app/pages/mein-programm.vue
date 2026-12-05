
<script setup lang="ts">
import MyProgramList from "~/components/feature/program/MyProgramList.vue";
import { useMyProgram } from "~/composables/useMyProgram.ts";
import { useAnnouncer } from "~/composables/useAnnouncer";
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from "vue";

const { savedSessions, isHydrated } = useMyProgram();
const { announce, clearAnnouncement } = useAnnouncer();

const programPage = ref<HTMLElement | null>(null);
const statusMessage = ref<HTMLElement | null>(null);

const programStatus = computed(() => {
    const count = savedSessions.value.length;

    if (count === 0) {
        return "Du hast noch keine Sessions gespeichert.";
    }

    if (count === 1) {
        return "Du hast eine Session gespeichert.";
    }

    return `Du hast ${count} Sessions gespeichert.`;
});

watch(
    () => savedSessions.value.map(session => session.id),
    async (newIds, oldIds) => {
        if (!isHydrated.value || newIds.length >= oldIds.length) {
            return;
        }

        const buttons = Array.from(
            programPage.value?.querySelectorAll<HTMLButtonElement>(
                'button[data-program-toggle]'
            ) ?? []
        );

        const focusedIndex = buttons.findIndex(
            button => button === document.activeElement
        );

        if (focusedIndex === -1) {
            return;
        }

        const focusedId = buttons[focusedIndex]?.dataset.programToggle;

        if (focusedId && newIds.includes(focusedId)) {
            return;
        }

        await nextTick();

        const remainingButtons = Array.from(
            programPage.value?.querySelectorAll<HTMLButtonElement>(
                'button[data-program-toggle]'
            ) ?? []
        );

        if (remainingButtons.length > 0) {
            const nextIndex = Math.min(
                focusedIndex,
                remainingButtons.length - 1
            );

            remainingButtons[nextIndex]?.focus();
        } else {
            statusMessage.value?.focus();
        }
    },
    { flush: "pre" }
);

onMounted(() => {
    watch(
        [isHydrated, programStatus],
        async ([hydrated, status], previous) => {
            if (!hydrated) {
                return;
            }

            await nextTick();

            if (document.activeElement === statusMessage.value) {
                return;
            }

            announce(status);
        },
        {
            immediate: true,
            flush: "post"
        }
    );
});

onBeforeUnmount(() => {
    clearAnnouncement();
});
</script>

<template>
    <div ref="programPage">
        <h1>Mein Programm</h1>

        <div v-if="!isHydrated" class="skeleton">
            Dein Programm wird geladen...
        </div>

        <p
            v-else
            ref="statusMessage"
            tabindex="-1"
        >
            {{ programStatus }}
        </p>

        <div v-if="isHydrated && savedSessions.length > 0">
            <MyProgramList :savedSessions="savedSessions" />
        </div>
    </div>
</template>
