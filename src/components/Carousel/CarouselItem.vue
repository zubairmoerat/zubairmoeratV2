<script setup lang="ts">
import { inject } from "vue";
const carousel = inject<any>("carousel");
</script>

<template>
    <div role="group" aria-roledescription="slide" class="min-w-0 shrink-0 grow-0 basis-full"
        :class="carousel.orientation === 'horizontal' ? 'pl-4' : 'pt-4'">
        <slot />
    </div>
</template>
