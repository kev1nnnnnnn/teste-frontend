<script setup lang="ts">
import AppSidebar from '@/components/layout/AppSidebar.vue'
</script>

<template>
  <v-app>
    
    <!-- MENU LATERAL -->
    <AppSidebar />

    <!-- CONTEÚDO -->
    <v-main>
      <router-view />
    </v-main>

  </v-app>
</template>