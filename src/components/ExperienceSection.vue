<template>
    <section id="experience" class="min-h-screen py-25 px-6 bg-slate-50">
        <div class="fade-in">
            <div class="container mx-auto max-w-4xl">
                <div class="flex items-center mb-12">
                    <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mr-6">
                        Where I've Worked
                    </h2>
                    <div class="flex-1 h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
                </div>
                <div class="space-y-12">
                    <div v-for="xp in myStore.experience" :key="xp.id" class="bg-white rounded-lg p-8 shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-200">
                        <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                            <div>
                                <h3 class="text-xl font-bold text-slate-900 mb-2">
                                    {{ xp.title }} @ <a :href="xp.companyURL" target="_blank" class="text-blue-600 hover:text-blue-700 inline-flex items-center">{{ xp.place }} <Icon icon="mdi:external-link" class="ml-1"/></a>
                                </h3>
                            </div>
                            <div class="flex items-center text-slate-600 font-mono text-sm">
                                <Icon icon="mdi:calendar" class="mr-2"/>
                                {{ xp.year }}
                            </div>
                        </div>
                        <ul class="space-y-3 mb-6">
                            <li class="flex items-start">
                                <div class="w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                                <span class="text-slate-600 leading-relaxed">{{ xp.description }}</span>
                            </li>
                        </ul>
                        <!-- TODO: add technologies used at each company in JSON data -->
                        <div class="flex flex-wrap gap-2">
                            <span v-for="tech in xp.tech" :key="tech" class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-mono">{{ tech }}</span>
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

const myStore = usePortfolioStore();

onMounted(() => {
    myStore.fetchPortfolio();
});
</script>