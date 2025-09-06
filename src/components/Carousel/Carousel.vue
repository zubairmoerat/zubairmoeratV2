<script setup lang="ts">
import { ref, provide, onMounted, onUnmounted, reactive } from "vue";
import EmblaCarousel from "embla-carousel";
import type { EmblaOptionsType, EmblaCarouselType } from "embla-carousel";

interface CarouselProps {
    opts?: EmblaOptionsType;
    orientation?: "horizontal" | "vertical";
}
const props = defineProps<CarouselProps>();

const viewport = ref<HTMLDivElement | null>(null);
const api = ref<EmblaCarouselType | null>(null);

const state = reactive({
    canScrollPrev: false,
    canScrollNext: false,
});

function onSelect() {
    if (!api.value) return;
    state.canScrollPrev = api.value.canScrollPrev();
    state.canScrollNext = api.value.canScrollNext();
}

function scrollPrev() { api.value?.scrollPrev(); }
function scrollNext() { api.value?.scrollNext(); }

let ro: ResizeObserver | null = null;
let mo: MutationObserver | null = null;

onMounted(() => {
    if (!viewport.value) return;

    api.value = EmblaCarousel(viewport.value, {
        ...props.opts,
        axis: props.orientation === "vertical" ? "y" : "x",
    });

    api.value.on("select", onSelect);
    api.value.on("reInit", onSelect);
    onSelect();

    // Re-init when size or slides change (async data)
    ro = new ResizeObserver(() => api.value?.reInit());
    ro.observe(viewport.value);

    mo = new MutationObserver(() => api.value?.reInit());
    mo.observe(viewport.value, { childList: true, subtree: true });
});

onUnmounted(() => {
    api.value?.destroy();
    ro?.disconnect();
    mo?.disconnect();
});

// provide context
provide("carousel", {
    viewport,
    api,
    state,
    scrollPrev,
    scrollNext,
    orientation: props.orientation ?? "horizontal",
});
</script>

<template>
    <div class="relative w-full" role="region" aria-roledescription="carousel">
        <slot />
    </div>
</template>
