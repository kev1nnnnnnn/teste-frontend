<script setup lang="ts">
import './styles.css'       

import { ref, onMounted, computed } from 'vue'
import { getProducts } from '@/services/productsService'
import { getUsers } from '@/services/userService'

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'

import { Doughnut } from 'vue-chartjs'

ChartJS.register(Title, Tooltip, Legend, ArcElement)

const totalUsers = ref(0)
const totalProducts = ref(0)


const productsPerUser = ref<any[]>([])

/* ======================
   LOAD DATA
====================== */
const loadDashboard = async () => {
  const usersRes = await getUsers()
  const productsRes = await getProducts()

  const users = usersRes.data
  const products = productsRes.data

  totalUsers.value = users.length
  totalProducts.value = products.length

  const grouped: Record<string, number> = {}

  products.forEach((p: any) => {
    const name = p.user?.nome || 'Sem usuário'
    grouped[name] = (grouped[name] || 0) + 1
  })

  productsPerUser.value = Object.entries(grouped)
}


const avgProductsPerUser = computed(() => {
  if (!totalUsers.value) return 0
  return (totalProducts.value / totalUsers.value).toFixed(1)
})

const topUser = computed(() => {
  if (!productsPerUser.value.length) return '-'

  const sorted = [...productsPerUser.value].sort((a, b) => b[1] - a[1])
  return sorted[0][0]
})

/* ======================
   CHART
====================== */
const chartData = computed(() => {
  const top = productsPerUser.value.slice(0, 5)

  const other = productsPerUser.value
    .slice(5)
    .reduce((acc, [, v]) => acc + v, 0)

  const labels = top.map(([name]) => name)
  const data = top.map(([, value]) => value)

  if (other > 0) {
    labels.push('Outros')
    data.push(other)
  }

  return {
    labels,
    datasets: [
      {
        data,
        backgroundColor: [
          '#42A5F5',
          '#66BB6A',
          '#FFA726',
          '#EF5350',
          '#AB47BC',
          '#90A4AE'
        ]
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '70%'
}

onMounted(loadDashboard)
</script>

<template>
  <v-container class="dashboard">

    <!-- HEADER -->
    <header class="dashboard__header">
      <div>
        <h1 class="dashboard__title">Dashboard</h1>
        <p class="dashboard__subtitle">
          Visão geral do sistema
        </p>
      </div>
    </header>

    <section class="dashboard__kpis">

      <v-card class="kpi">
        <div class="kpi__label">Usuários</div>
        <div class="kpi__value">{{ totalUsers }}</div>
      </v-card>

      <v-card class="kpi">
        <div class="kpi__label">Produtos</div>
        <div class="kpi__value">{{ totalProducts }}</div>
      </v-card>

      <v-card class="kpi">
        <div class="kpi__label">Média por usuário</div>
        <div class="kpi__value">{{ avgProductsPerUser }}</div>
      </v-card>

    </section>

    <!-- CONTENT -->
    <main class="dashboard__content">

      <!-- CHART -->
      <section class="dashboard__card dashboard__card--large">

        <header class="card__header">
          <h2>Produtos por usuário</h2>
          <span class="card__hint">Top distribuição</span>
        </header>

        <div class="chart-wrapper">
          <Doughnut :data="chartData" :options="chartOptions" />
        </div>

      </section>

      <!-- INSIGHTS -->
      <aside class="dashboard__card dashboard__card--small">

        <header class="card__header">
          <h2>Insights</h2>
        </header>

        <ul class="insights">
          <li>
            <strong>Top usuário:</strong> {{ topUser }}
          </li>

          <li>
            <strong>Total produtos:</strong> {{ totalProducts }}
          </li>

          <li>
            <strong>Status:</strong> Sistema saudável
          </li>
        </ul>

      </aside>

    </main>

  </v-container>
</template>