<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const items = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', path: '/dashboard' },

  { type: 'divider' },

  { title: 'Gestão', type: 'header' },

  { title: 'Usuários', icon: 'mdi-account', path: '/users' },
  { title: 'Produtos', icon: 'mdi-package-variant', path: '/products' },
]

const isActive = (path: string) => route.path.startsWith(path)
</script>

<template>
  <v-navigation-drawer permanent width="260">

    <!-- HEADER -->
    <div class="pa-4">
      <h2 class="text-h6 font-weight-bold">
        Sistema
      </h2>
    </div>

    <v-divider />

    <!-- MENU -->
    <v-list density="compact" nav>

      <template v-for="item in items" :key="item.title || item.type">

        <!-- HEADER -->
        <v-list-subheader v-if="item.type === 'header'">
          {{ item.title }}
        </v-list-subheader>

        <!-- DIVIDER -->
        <v-divider v-else-if="item.type === 'divider'" class="my-2" />

        <!-- ITEM -->
        <v-list-item
          v-else
          :title="item.title"
          :prepend-icon="item.icon"
          :active="isActive(item.path)"
          color="primary"
          @click="router.push(item.path)"
          link
        />

      </template>

    </v-list>

  </v-navigation-drawer>
</template>