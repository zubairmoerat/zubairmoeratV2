<template>
    <header :class="[ `fixed top-0 w-full z-50 transition-all duration-300`, isScrolled ? `bg-white/90 backdrop-blur-md shadow-lg` : `bg-transparent` ]">
        <nav class="container mx-auto px-6 py-4">
            <div class="flex items-center justify-between">
                <a href="#home" class="text-2xl font-bold bg-gradient-to-r from-blue-600 to bg-purple-600 bg-clip-text text-transparent">ZM</a>
                <div class="hidden md:flex items-center space-x-8">
                    <a v-for="(item, index) in navItems" :key="index" :href="item.href" class="text-slate-700 hover:text-blue-600 transition-colors duration-200 font-medium">{{ item.label }}</a>
                    <a :href="resume" class="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-medium" download="Zubair Moerat_CV">Resume</a>
                </div>
                <button class="md:hidden text-slate-700" @click="isMenuOpen = !isMenuOpen">
                    <Icon v-if="isMenuOpen" icon="akar-icons:cross"/>
                    <Icon v-else icon="material-symbols:menu-rounded"/>
                </button>
            </div>
            <div v-if="isMenuOpen" class="md:hidden mt-4 py-4 bg-white rounded-lg shadow-lg">
                <a v-for="(item, index) in navItems" :key="index" :href="item.href" class="block px-4 py-2 text-slate-700 hover:bg-slate-50 transition-colors duration-200" @click="isMenuOpen = false">{{ item.label }}</a>
                <a :href="resume" class="block mx-4 mt-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-center font-medium" download="Zubair Moerat_CV">Resume</a>
            </div>
        </nav>
    </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import resume from '@/assets/CV/ZubairMoerat_CV.pdf';

interface NavItem {
    href: string
    label: string
}

const navItems: NavItem[] = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#project' },
    { label: 'Contact', href: '#contact' },
];

const isMenuOpen = ref<boolean>(false);
const isScrolled = ref<boolean>(false);

const handleScroll = (): void => {
    isScrolled.value = window.scrollY > 50;
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>
