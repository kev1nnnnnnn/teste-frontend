<script setup lang="ts">
import { ref } from 'vue'
import { createUser } from '@/services/userService'
import { getErrorMessage } from '@/utils/errorHandler'
const form = ref({
  nome: '',
  cpf: '',
  email: '',
  password: '',
})

const loading = ref(false)
const success = ref(false)
const error = ref('')

const submit = async () => {
  loading.value = true
  error.value = ''
  success.value = false

  try {
    await createUser(form.value)

    success.value = true

    form.value = {
      nome: '',
      cpf: '',
      email: '',
      password: '',
    }

    setTimeout(() => {
      router.push('/users')
    }, 1000)

  } catch (err: any) {
   error.value = getErrorMessage(err, 'Erro ao criar usuário')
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
        Criar Usuário
      </v-card-title>

      <v-card-subtitle class="text-center">
        Preencha os dados abaixo para cadastrar um novo usuário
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
            label="Senha"
            type="password"
            required
            minlength="6"
          />

          <!-- ERRO -->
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
            Usuário criado com sucesso!
          </v-alert>

          <!-- BOTÃO -->
          <v-btn
            class="mt-4"
            color="primary"
            type="submit"
            :loading="loading"
            block
          >
            Criar Usuário
          </v-btn>

        </v-form>

      </v-card-text>

    </v-card>

  </v-container>
</template>