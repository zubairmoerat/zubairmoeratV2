<template>
  <div class="min-h-sreen bg-gradient-to-br from-slate-50 to-blue-50">
    <Header v-if="!isNotFound"/>
    <main>
      <RouterView/>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Header from './components/Header.vue';

const route = useRoute();
const isNotFound = computed(() => route.name === 'NotFound');
</script>

<style>
::-webkit-scrollbar {
  display: none;
}

* {
  -ms-overflow-style: none;
  scrollbar-width: none; 
}
</style>