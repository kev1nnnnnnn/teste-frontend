<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getUsers, deleteUser } from '@/services/userService'
import { stringToColor, getInitials } from '@/utils/string'
import { maskCpf } from '@/utils/maskCpf'

interface User {
  id: number
  nome: string
  cpf: string
  email: string
}

const router = useRouter()

const users = ref<User[]>([])
const loadingDelete = ref<number | null>(null)

const loadUsers = async () => {
  try {
    const response = await getUsers()
    users.value = response.data
  } catch (error) {
    console.error('Erro ao carregar usuários', error)
  }
}

const goToCreate = () => {
  router.push('/create-users')
}

const goToEdit = (id: number) => {
  router.push(`/users/edit/${id}`)
}

const deleteUserById = async (id: number) => {
  const confirmDelete = confirm('Tem certeza que deseja excluir este usuário?')
  if (!confirmDelete) return

  loadingDelete.value = id

  try {
    await deleteUser(id)
    await loadUsers()
  } catch (error) {
    console.error('Erro ao deletar usuário', error)
  } finally {
    loadingDelete.value = null
  }
}

onMounted(loadUsers)
</script>
<template>
  <v-container>

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">

      <h1 class="text-h5 font-weight-bold">
        Usuários
      </h1>

      <v-btn
        color="primary"
        @click="goToCreate"
      >
        Criar Usuário
      </v-btn>

    </div>

    <!-- TABLE -->
    <v-table class="elevation-1 rounded-lg">

      <thead>
        <tr>
          <th>Usuário</th>
          <th>CPF</th>
          <th>Email</th>
          <th class="text-center">Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="user in users" :key="user.id">

          <!-- USER CHIP SAAS -->
          <td>
            <v-tooltip location="top" :text="user.email">

              <template #activator="{ props }">
                <v-chip
                  v-bind="props"
                  :color="stringToColor(user.nome)"
                  variant="tonal"
                  size="small"
                  class="font-weight-medium"
                >
                  <v-avatar
                    start
                    size="22"
                    :color="stringToColor(user.nome)"
                    class="mr-2"
                  >
                    <span class="text-white text-caption">
                      {{ getInitials(user.nome) }}
                    </span>
                  </v-avatar>

                  {{ user.nome }}
                </v-chip>
              </template>

            </v-tooltip>
          </td>

          <!-- CPF -->
          <td class="text-grey-darken-1">
            {{ maskCpf(user.cpf) }}
          </td>
          <!-- EMAIL -->
          <td class="text-grey-darken-1">
            {{ user.email }}
          </td>

          <!-- ACTIONS -->
          <td>
            <div class="d-flex justify-center align-center ga-2">

              <!-- EDIT -->
              <v-btn
                icon
                size="small"
                density="compact"
                variant="text"
                color="primary"
                @click="goToEdit(user.id)"
              >
                <v-icon size="18">mdi-pencil</v-icon>
              </v-btn>

              <!-- DELETE -->
              <v-btn
                icon
                size="small"
                density="compact"
                variant="text"
                color="red"
                :loading="loadingDelete === user.id"
                @click="deleteUserById(user.id)"
              >
                <v-icon size="18">mdi-delete</v-icon>
              </v-btn>

            </div>
          </td>

        </tr>
      </tbody>

    </v-table>

  </v-container>
</template>