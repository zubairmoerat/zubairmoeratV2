<template>
    <footer class="flex justify-center w-full">
        <div>
            <p class="text-slate-700">Loosely designed in <a href="https://www.figma.com/" class="text-blue-600 hover:underline decoration-solid">Figma</a>. Built in <a href="https://code.visualstudio.com/" class="text-blue-600 hover:underline decoration-solid">VsCode</a> code editor.</p>
            <p class="text-slate-700">Built with <a href="https://vuejs.org/" class="text-blue-600 hover:underline decoration-solid">Vue.js</a> and <a href="https://tailwindcss.com/" class="text-blue-600 hover:underline decoration-solid">Tailwind CSS</a>, deployed with <a href="https://vercel.com/" class="text-blue-600 hover:underline decoration-solid">Vercel</a>.</p>
        </div>
    </footer>
</template>

<script setup lang="ts">
const currYear = new Date().getFullYear();
</script>
