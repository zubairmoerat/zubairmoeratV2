<template>
    <section id="about" class="min-h-screen py-25 px-6">
        <div class="container mx-auto max-w-4xl">
            <div class="fade-in">
                <div class="flex items-center mb-12">
                    <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mr-6">About Me</h2>
                    <div class="flex-1 h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
                </div>
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div class="space-y-6">
                        <p class="text-slate-600 leading-relaxed">
                            I'm a dynamic individual with a passion for a well-rounded lifestyle. I find joy in staying active and fit, making frequent visits to the gym to engage in various workouts. The love for the outdoors is another facet of my life, as hiking, biking, and exploring nature provides a perfect balance to the tech-driven world. On the intellectual side, I'm deeply immersed in the fields of engineering and software development.
                        </p>
                        <p class="text-slate-600 leading-relaxed">
                            With a keen interest in problem-solving and innovation, I enjoy tackling challenges both in the physical realm through engineering projects and in the virtual world through software development. This combination of a strong body, an adventurous spirit, and a sharp mind defines my multifaceted and fulfilling lifestyle. My main focus these days is building accessible, inclusive products and digital experiences for a variety of clients.
                        </p>
                        <p class="text-slate-600 leading-relaxed">
                            Here are a few technologies I've been working with recently:
                        </p>
                        <div class="grid grid-cols-2 gap-2">
                            <div v-for="s in myStore.skills" :key="s.id" class="flex items-center">
                                <div class="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                                <span class="text-slate-600 font-mono text-sm">{{ s.skill }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-8">
                        <div class="relative group">
                            <img src="https://iili.io/JN87gpf.jpg" alt="me" class="w-80 h-80 rounded-lg shadow-lg" />
                            <div
                                class="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg opacity-20 group-hover:opacity-10 transition-opacity duration-200">
                            </div>
                        </div>
                        <div class="grid grid-cols-3 gap-4">
                            <div v-for="(item, index) in iconItems" :key="index"
                                class="text-center p-4 bg-white rounded-lg shadow-sm border border-slate-200">
                                <Icon :icon="item.icon" class="mx-auto mb-2 text-blue-600" />
                                <p class="text-sm font-medium text-slate-700">{{ item.label }}</p>
                            </div>
                        </div>
                        <div class="mt-8">
                            <h3 class="text-lg font-semibold text-slate-900 mb-4 text-center">
                                Technical Badges
                            </h3>
                            <Carousel :opts="{ align: 'start', loop: true }" class="w-full max-w-sm mx-auto">
                                <CarouselContent>
                                    <CarouselItem v-for="item in myStore.badges" :key="item.id">
                                        <div class="p-1">
                                            <div
                                                class="bg-white rounded-lg shadow-sm border border-slate-200 p-4 text-center h-full">
                                                <img :src="item.image" :alt="item.cert" class="w-24 h-24 mx-auto"
                                                    loading="lazy" />
                                                <h4 class="font-medium text-slate-900 text-xs mb-1 leading-tight">{{
                                                    item.cert }}</h4>
                                            </div>
                                        </div>
                                    </CarouselItem>
                                </CarouselContent>
                                <CarouselPrevious />
                                <CarouselNext />
                            </Carousel>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { usePortfolioStore } from '@/stores';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/Carousel';

const myStore = usePortfolioStore();

onMounted(() => {
    myStore.fetchPortfolio();
});

interface IconItem {
    icon: string
    label: string
}

const iconItems: IconItem[] = [
    { icon: 'mingcute:code-fill', label: 'Clean Code' },
    { icon: 'material-symbols:palette', label: 'Design' },
    { icon: 'mynaui:zap-solid', label: 'Performance' },
]
</script>