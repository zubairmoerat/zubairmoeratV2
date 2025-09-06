<template>
    <section id="home" class="flex min-h-screen items-center justify-center px-6">
        <div class="container mx-auto text-center">
            <div class="fade-in">
                <div class="mb-8">
                    <img src="https://iili.io/JW5qdoG.jpg" alt="Me" loading="lazy"
                        class="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-blue-200 shadow-lg">
                </div>
                <h1 class="text-5xl md:text-7xl font-bold text-slate-900 mb-6">
                    Zubair Moerat
                </h1>
                <h2 class="text-4xl md:text-6xl font-bold text-slate-600 mb-8">
                    Full-Stack Engineer
                </h2>
                <p class="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                    I specialise in building digital experience. Currently, I'm focused on building accessible,
                    human-centered products at <span
                        class="text-blue-600 font-medium hover:underline decoration-solid"><a
                            href="https://zarmediagroup.com/" target="_blank">ZarMediaGroup</a></span>
                </p>
                <div class="flex items-center justify-center space-x-6 mb-12">
                    <a v-for="(item, index) in iconItems" :key="index" :href="item.href" target="_blank"
                        class="text-slate-600 hover:text-blue-600 transition-colors duration-200">
                        <Icon :icon="item.icon" width="32" height="32" />
                    </a>
                </div>
                <a href="#about" class="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-xl transition-all duration-200 font-medium group">Get
                    To Know Me</a>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
interface IconItem {
    icon: string
    href: string
}

const iconItems: IconItem[] = [
    { icon: 'mdi:linkedin', href: 'https://www.linkedin.com/in/zubair-moerat-843083380/' },
    { icon: 'mdi:github', href: 'https://github.com/zubairmoerat' },
    { icon: 'material-symbols:mail', href: 'mailto:business.zubairmoerat@gmail.com' },
]
</script>