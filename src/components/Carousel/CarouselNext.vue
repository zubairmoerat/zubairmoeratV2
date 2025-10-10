<script setup lang="ts">
import { inject } from "vue";
import { Icon } from "@iconify/vue";

const carousel = inject<any>("carousel");
</script>

<template>
    <button
        class="absolute h-8 w-8 rounded-full border border-slate-300 bg-white shadow items-center justify-center hidden md:flex"
        :class="carousel.orientation === 'horizontal'
            ? '-right-12 top-1/2 -translate-y-1/2'
            : '-bottom-12 left-1/2 -translate-x-1/2 rotate-90'" :disabled="!carousel.state.canScrollNext"
        @click="carousel.scrollNext">
        <Icon icon="lucide:arrow-right" class="h-4 w-4" />
        <span class="sr-only">Next slide</span>
    </button>
</template>
