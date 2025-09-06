<template>
    <section id="contact" class="min-h-screen py-20 px-6 bg-slate-50">
        <div class="fade-in">
            <div class="container mx-auto max-w-4xl text-center md:p-20">
                <div class="flex items-center justify-center mb-12">
                    <div class="flex-1 h-px bg-gradient-to-r from-transparent to-slate-300"></div>
                    <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mx-6">
                        Get In Touch
                    </h2>
                    <div class="flex-1 h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
                </div>
                <div class="mb-12">
                    <p class="text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
                        I'm actively looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                    <a href="mailto:business.zubairmoerat@gmail.com" target="_blank" class="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-xl transition-all duration-200 font-medium text-lg">Say Hello</a>
                </div>
                <div class="grid md:grid-cols-3 gap-8 mb-12">
                    <div v-for="(item, index) in contactItems" :key="index" class="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm border border-slate-200">
                        <Icon :icon="item.icon" class="text-purple-600 mb-4" width="32" hieght="32"/>
                        <h3 class="font-bold text-slate-900 mb-2">{{ item.label }}</h3>
                        <p class="text-slate-600 text-sm">{{ item.description }}</p>
                    </div>
                </div>
            </div>
        </div>
        <Footer />
    </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import Footer from './Footer.vue';

interface contactItem {
    icon: string
    label: string;
    description: string
}

const contactItems: contactItem[] =[
    { icon: 'material-symbols:mail', label: 'Email', description: 'business.zubairmoerat@gmail.com'},
    { icon: 'ic:baseline-phone', label: 'Phone', description: '+27 68 266 5739'},
    { icon: 'tabler:map-pin-filled', label: 'Location', description: 'Cape Town, WC'},

]
</script>