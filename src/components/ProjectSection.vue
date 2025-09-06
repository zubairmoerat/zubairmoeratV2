<template>
    <section id="project" class="min-h-screen py-25 px-6">
        <div class="container mx-auto max-w-6xl">
            <div class="fade-in">
                <div class="flex items-center mb-12">
                <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mr-6">
                    Some Things I've Built
                </h2>
                <div class="flex-1 h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
                </div>
                <div class="space-y-20 mb-20">
                    <div v-for="(project, index) in featuredProjects" :key="project.id" class="grid md:grid-cols-12 gap-8 items-center" :class="{ 'md:direction-rtl': index % 2 === 1 }" >
                        <div class="md:col-span-7" :class="{ 'md:order-2': index % 2 === 1 }">
                            <div class="relative group">
                                <img :src="project.image" :alt="project.title" class="w-90 h-auto object-fill rounded-lg shadow-lg">
                                <div class="absolute inset-0 bg-blue-600 opacity-20 rounded-lg group-hover:opacity-10 transition-opacity duration-200"></div>
                            </div>
                        </div>
                        <div class="md:col-span-5" :class="{ 'md:order-1 md:text-right': index % 2 === 1 }">
                            <p class="text-blue-600 font-mono text-sm mb-2">
                                Featured Project 
                            </p>
                            <h3 class="text-2xl font-bold text-slate-900 mb-4">
                                {{ project.title }}
                            </h3>
                            <div class="bg-white p-6 rounded-lg shadow-lg border border-slate-200 mb-4">
                                <p class="text-slate-600 leading-relaxed">
                                    {{ project.description }}
                                </p>
                            </div>
                            <div class="flex flex-wrap gap-2 mb-4" :class="{ 'md:justify-end': index % 2 === 1 }">
                                <span v-for="tech in project.technologies" :key="tech" class="text-slate-600 font-mono text-sm">
                                    {{ tech }}
                                </span>
                            </div>
                            <div class="flex space-x-4" :class="{ 'md:justify-end': index % 2 === 1 }">
                                <a :href="project.github" target="_blank" class="text-slate-600 hover:text-blue-600 transition-colors duration-200">
                                    <Icon icon="mdi:github" width="20" height="20" />
                                </a>
                                <a :href="project.link" target="_blank" class="text-slate-600 hover:text-blue-600 transition-colors duration-200">
                                    <Icon icon="mdi:open-in-new" width="20" height="20" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 class="text-2xl font-bold text-slate-900 mb-8 text-center">
                        Other Noteworthy Projects
                    </h3>
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div v-for="oproject in otherProjects" :key="oproject.id" class="bg-white p-6 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-all duration-200 hover:-translate-y-1">
                            <div class="flex items-center justify-between mb-4">
                                <img :src="oproject.image" :alt="oproject.title" class="w-12 h-12 rounded-lg object-cover">
                                <div class="flex space-x-3">
                                    <a :href="oproject.github" target="_blank" class="text-slate-600 hover:text-blue-600 transition-colors duration-200">
                                        <Icon icon="mdi:github" width="18" height="18" />
                                    </a>
                                    <a :href="oproject.link" target="_blank" class="text-slate-600 hover:text-blue-600 transition-colors duration-200">
                                        <Icon icon="mdi:open-in-new" width="18" height="18" />
                                    </a>
                                </div>
                            </div>
                            <h4 class="text-xl font-bold text-slate-900 mb-3">{{ oproject.title }}</h4>
                            <p class="text-slate-600 mb-4 leading-relaxed">{{ oproject.description }}</p>
                            <div class="flex flex-wrap gap-2">
                                <span v-for="tech in oproject.technologies.slice(0,3)" :key="tech" class="text-slate-600 font-mono text-xs">
                                    {{ tech }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { usePortfolioStore } from '@/stores';

const myStore = usePortfolioStore();

onMounted(() => {
    myStore.fetchPortfolio();
});

const projects = computed(() => myStore.projects);
const featuredProjects = computed(() => projects.value.filter(p => p.featured));
const otherProjects = computed(() => projects.value.filter(p => !p.featured));
</script>