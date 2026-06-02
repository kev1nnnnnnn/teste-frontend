<script setup lang="ts">
import './styles.css'

import { ref, onMounted, computed } from 'vue'
import { getUsers } from '@/services/userService'
import { getRelatorioSql } from '@/services/relatorioService'

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'

import { Doughnut } from 'vue-chartjs'

ChartJS.register(Title, Tooltip, Legend, ArcElement)

/* ======================
   STATE
====================== */
const totalUsers = ref(0)
const totalProducts = ref(0)

const usuariosMaisProdutos = ref<any[]>([])
const produtoMaisCaro = ref<any[]>([])
const faixaPreco = ref<any[]>([])

/* ======================
   LOAD DATA
====================== */
const loadDashboard = async () => {
  const usersRes = await getUsers()
  const relatorioRes = await getRelatorioSql()

  const users = usersRes.data
  const data = relatorioRes.data

  totalUsers.value = users.length

  usuariosMaisProdutos.value = data.usuarios_mais_produtos
  produtoMaisCaro.value = data.produto_mais_caro_por_usuario
  faixaPreco.value = data.faixa_preco_produtos

  // soma total de produtos (ranking)
  totalProducts.value = usuariosMaisProdutos.value.reduce(
    (acc: number, item: any) => acc + Number(item.total_produtos),
    0
  )
}

/* ======================
   COMPUTED
====================== */
const avgProductsPerUser = computed(() => {
  if (!totalUsers.value) return 0
  return (totalProducts.value / totalUsers.value).toFixed(1)
})

/* ======================
   CHART (RANKING USUÁRIOS)
====================== */
const chartData = computed(() => {
  const top = usuariosMaisProdutos.value.slice(0, 5)

  return {
    labels: top.map((u: any) => u.nome),
    datasets: [
      {
        data: top.map((u: any) => Number(u.total_produtos)),
        backgroundColor: [
          '#42A5F5',
          '#66BB6A',
          '#FFA726',
          '#EF5350',
          '#AB47BC'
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
  <v-container class="dashboard pa-6">

    <!-- HEADER -->
    <header class="dashboard__header mb-6">
      <div>
        <h1 class="text-h5 font-weight-bold">Dashboard SQL</h1>
        <p class="text-medium-emphasis">
          Visão geral inteligente do sistema
        </p>
      </div>
    </header>

    <!-- KPI CARDS -->
    <section class="kpi-grid mb-6">

      <v-card class="kpi-card elevation-1">
        <div class="kpi-title">Usuários</div>
        <div class="kpi-value">{{ totalUsers }}</div>
      </v-card>

      <v-card class="kpi-card elevation-1">
        <div class="kpi-title">Produtos</div>
        <div class="kpi-value">{{ totalProducts }}</div>
      </v-card>

      <v-card class="kpi-card elevation-1">
        <div class="kpi-title">Média por usuário</div>
        <div class="kpi-value">{{ avgProductsPerUser }}</div>
      </v-card>

    </section>

    <!-- MAIN CONTENT -->
    <section class="dashboard-grid">

      <!-- CHART -->
      <v-card class="card card-large elevation-2">
        <div class="card-header">
          <h3>Top usuários</h3>
          <span>Distribuição SQL</span>
        </div>

        <div class="chart-wrapper">
          <Doughnut :data="chartData" :options="chartOptions" />
        </div>
      </v-card>

      <!-- USERS -->
      <v-card class="card elevation-1">
        <div class="card-header">
          <h3>Usuários ativos</h3>
        </div>

        <div class="list">
          <div
            v-for="u in usuariosMaisProdutos"
            :key="u.id"
            class="list-item"
          >
            <div class="avatar">{{ u.nome.charAt(0) }}</div>

            <div class="info">
              <div class="name">{{ u.nome }}</div>
              <div class="meta">{{ u.total_produtos }} produtos</div>
            </div>
          </div>
        </div>
      </v-card>

      <!-- PRODUTO MAIS CARO -->
      <v-card class="card elevation-1">
        <div class="card-header">
          <h3>Produto mais caro</h3>
        </div>

        <div class="list">
          <div
            v-for="p in produtoMaisCaro"
            :key="p.user_id"
            class="list-item"
          >
            <div class="badge">💰</div>

            <div class="info">
              <div class="name">{{ p.usuario }}</div>
              <div class="meta">
                {{ p.produto }} — R$ {{ p.preco }}
              </div>
            </div>
          </div>
        </div>
      </v-card>

      <!-- FAIXA DE PREÇO -->
      <v-card class="card elevation-1">
        <div class="card-header">
          <h3>Faixa de preço</h3>
        </div>

        <div class="list">
          <div
            v-for="f in faixaPreco"
            :key="f.faixa_preco"
            class="list-item"
          >
            <div class="badge">📊</div>

            <div class="info">
              <div class="name">{{ f.faixa_preco }}</div>
              <div class="meta">
                {{ f.total_produtos }} produtos
              </div>
            </div>
          </div>
        </div>
      </v-card>

    </section>

  </v-container>
</template>