<script setup lang="ts">
import { inject } from "vue";
import { Icon } from "@iconify/vue";

const carousel = inject<any>("carousel");
</script>

<template>
    <button
        class="absolute h-8 w-8 rounded-full border border-slate-300 bg-white shadow hidden md:flex items-center justify-center"
        :class="carousel.orientation === 'horizontal'
            ? '-left-12 top-1/2 -translate-y-1/2'
            : '-top-12 left-1/2 -translate-x-1/2 rotate-90'" :disabled="!carousel.state.canScrollPrev"
        @click="carousel.scrollPrev">
        <Icon icon="lucide:arrow-left" class="h-4 w-4" />
        <span class="sr-only">Previous slide</span>
    </button>
</template>
