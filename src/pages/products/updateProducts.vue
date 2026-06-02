<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProduct, updateProduct } from '@/services/productsService'
import { getUsers } from '@/services/userService'
import { getErrorMessage } from '@/utils/errorHandler'

const route = useRoute()
const router = useRouter()

const productId = Number(route.params.id)

const users = ref<any[]>([])

const form = ref({
  user_id: null as number | null,
  nome: '',
  preco: '',
  descricao: '',
})

const loading = ref(false)
const success = ref(false)
const error = ref('')

// USERS (para select)
const loadUsers = async () => {
  try {
    const response = await getUsers()
    users.value = response.data
  } catch (err) {
    console.error('Erro ao carregar usuários.', err)
  }
}

// PRODUCT
const loadProduct = async () => {
  try {
    const response = await getProduct(productId)
    const data = response.data

    form.value.user_id = data.user_id
    form.value.nome = data.nome
    form.value.preco = data.preco
    form.value.descricao = data.descricao
  } catch (err) {
    error.value = 'Erro ao carregar produto'
  }
}

// UPDATE
const submit = async () => {
  loading.value = true
  error.value = ''
  success.value = false

  try {
    await updateProduct(productId, {
      ...form.value,
      user_id: Number(form.value.user_id),
      preco: Number(form.value.preco),
    })

    success.value = true

    setTimeout(() => {
      router.push('/products')
    }, 1000)
  } catch (err: any) {
     error.value = getErrorMessage(err, 'Erro ao criar produto.')
    loading.value = false
  }
}

onMounted(() => {
  loadUsers()
  loadProduct()
})
</script>

<template>
  <v-container
    class="d-flex justify-center align-center"
    style="min-height: 100vh;"
  >

    <v-card
      class="pa-6"
      width="100%"
      max-width="520"
    >

      <!-- HEADER -->
      <v-card-title class="justify-center">
        Editar Produto
      </v-card-title>

      <v-card-subtitle class="text-center">
        Atualize as informações do produto
      </v-card-subtitle>

      <v-card-text>

        <v-form @submit.prevent="submit">

          <!-- USUÁRIO -->
          <v-select
            v-model="form.user_id"
            :items="users"
            item-title="nome"
            item-value="id"
            label="Usuário"
            required
          />

          <!-- NOME -->
          <v-text-field
            v-model="form.nome"
            label="Nome do produto"
            required
          />

          <!-- PREÇO -->
          <v-text-field
            v-model="form.preco"
            label="Preço"
            type="number"
            required
          />

          <!-- DESCRIÇÃO -->
          <v-textarea
            v-model="form.descricao"
            label="Descrição"
          />

          <!-- ERROR -->
          <v-alert
            v-if="error"
            type="error"
            class="mt-3"
          >
            {{ error }}
          </v-alert>

          <!-- SUCCESS -->
          <v-alert
            v-if="success"
            type="success"
            class="mt-3"
          >
            Produto atualizado com sucesso!
          </v-alert>

          <!-- BUTTON -->
          <v-btn
            class="mt-4"
            color="primary"
            type="submit"
            :loading="loading"
            block
          >
            Salvar alterações
          </v-btn>

        </v-form>

      </v-card-text>

    </v-card>

  </v-container>
</template>