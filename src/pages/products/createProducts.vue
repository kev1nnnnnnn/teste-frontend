<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { createProduct } from '@/services/productsService'
import { getUsers } from '@/services/userService'
import { getErrorMessage } from '@/utils/errorHandler'

const users = ref([])

const form = ref({
  user_id: '',
  nome: '',
  preco: '',
  descricao: '',
})

const loading = ref(false)
const success = ref(false)
const error = ref('')

const loadUsers = async () => {
  try {
    const response = await getUsers()
    users.value = response.data
  } catch (err) {
    console.error(err)
  }
}

onMounted(loadUsers)

const submit = async () => {
  loading.value = true
  error.value = ''
  success.value = false

  try {
    await createProduct({
      ...form.value,
      user_id: Number(form.value.user_id),
      preco: Number(form.value.preco),
    })

    success.value = true

    form.value = {
      user_id: '',
      nome: '',
      preco: '',
      descricao: '',
    }
  } catch (err: any) {
   error.value = getErrorMessage(err, 'Erro ao criar produto.')
  } finally {
    loading.value = false
  }
}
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
        Criar Produto
      </v-card-title>

      <v-card-subtitle class="text-center">
        Cadastre um novo produto para um usuário
      </v-card-subtitle>

      <v-card-text>

        <v-form @submit.prevent="submit">

          <!-- USER SELECT -->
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
            Produto criado com sucesso!
          </v-alert>

          <!-- BUTTON -->
          <v-btn
            class="mt-4"
            color="primary"
            type="submit"
            :loading="loading"
            block
          >
            Criar Produto
          </v-btn>

        </v-form>

      </v-card-text>

    </v-card>

  </v-container>
</template>