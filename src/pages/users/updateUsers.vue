<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getUser, updateUser } from '@/services/userService'
import { getErrorMessage } from '@/utils/errorHandler'

const route = useRoute()
const router = useRouter()

const userId = Number(route.params.id)

const form = ref({
  nome: '',
  cpf: '',
  email: '',
  password: '',
})

const loading = ref(false)
const success = ref(false)
const error = ref('')

// carregar usuário
const loadUser = async () => {
  try {
    const response = await getUser(userId)
    const data = response.data

    form.value.nome = data.nome
    form.value.cpf = data.cpf
    form.value.email = data.email
  } catch (err) {
    error.value = 'Erro ao carregar usuário'
  }
}

// atualizar usuário
const submit = async () => {
  loading.value = true
  error.value = ''
  success.value = false

  try {
    await updateUser(userId, form.value)

    success.value = true

    setTimeout(() => {
      router.push('/users')
    }, 1000)
  } catch (err: any) {
     error.value = getErrorMessage(err, 'Erro ao criar usuário')
  } finally {
    loading.value = false
  }
}

onMounted(loadUser)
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
        Editar Usuário
      </v-card-title>

      <v-card-subtitle class="text-center">
        Atualize as informações do usuário
      </v-card-subtitle>

      <v-card-text>

        <v-form @submit.prevent="submit">

          <!-- Nome -->
          <v-text-field
            v-model="form.nome"
            label="Nome completo"
            required
          />

          <!-- CPF -->
          <v-text-field
            v-model="form.cpf"
            label="CPF"
            required
            maxlength="11"
          />

          <!-- Email -->
          <v-text-field
            v-model="form.email"
            label="E-mail"
            type="email"
            required
          />

          <!-- Senha -->
          <v-text-field
            v-model="form.password"
            label="Senha (deixe vazio para não alterar)"
            type="password"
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
            Usuário atualizado com sucesso!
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