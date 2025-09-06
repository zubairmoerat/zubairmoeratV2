<script setup lang="ts">
import { inject } from "vue";

// If you have a typed key, use that here; keeping it simple:
const carousel = inject<any>("carousel");
</script>

<template>
    <!-- IMPORTANT: function ref assigns the DOM node to the injected ref -->
    <div :ref="(el) => (carousel.viewport.value = el as HTMLDivElement)" class="overflow-hidden">
        <div class="flex" :class="carousel.orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col'">
            <slot />
        </div>
    </div>
</template>
