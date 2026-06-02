<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getProducts, deleteProduct } from '@/services/productsService'
import { stringToColor, getInitials } from '@/utils/string'

interface Product {
  id: number
  nome: string
  preco: number
  descricao: string
  user?: {
    id: number
    nome: string
  }
}

const router = useRouter()

const products = ref<Product[]>([])
const loadingDelete = ref<number | null>(null)

const loadProducts = async () => {
  try {
    const response = await getProducts()
    products.value = response.data
  } catch (error) {
    console.error('Erro ao carregar produtos', error)
  }
}

const goToCreate = () => {
  router.push('/create-products')
}

const goToEdit = (id: number) => {
  router.push(`/products/edit/${id}`)
}

const deleteProductById = async (id: number) => {
  const confirmDelete = confirm('Tem certeza que deseja excluir este produto?')
  if (!confirmDelete) return

  loadingDelete.value = id

  try {
    await deleteProduct(id)
    await loadProducts()
  } catch (error) {
    console.error('Erro ao deletar produto', error)
  } finally {
    loadingDelete.value = null
  }
}

onMounted(loadProducts)
</script>
<template>
  <v-container>

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">

      <h1 class="text-h5 font-weight-bold">
        Produtos
      </h1>

      <v-btn
        color="primary"
        @click="goToCreate"
      >
        Criar Produto
      </v-btn>

    </div>

    <!-- TABLE -->
    <v-table class="elevation-1 rounded-lg">

      <thead>
        <tr>
          <th>Nome</th>
          <th>Preço</th>
          <th>Descrição</th>
          <th>Usuário</th>
          <th class="text-center">Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="product in products" :key="product.id">

          <!-- NOME -->
          <td class="font-weight-medium">
            {{ product.nome }}
          </td>

          <!-- PREÇO -->
          <td>
            <span class="text-green-darken-2 font-weight-medium">
              R$ {{ product.preco }}
            </span>
          </td>

          <!-- DESCRIÇÃO -->
          <td class="text-grey-darken-1">
            {{ product.descricao }}
          </td>

          <!-- USUÁRIO SAAS PREMIUM -->
          <td>
            <v-tooltip
              v-if="product.user?.nome"
              location="top"
              :text="product.user?.email || 'Sem email'"
            >
              <template #activator="{ props }">
                <v-chip
                  v-bind="props"
                  :color="stringToColor(product.user?.nome)"
                  variant="tonal"
                  size="small"
                  class="font-weight-medium"
                >
                  <v-avatar
                    start
                    size="22"
                    :color="stringToColor(product.user?.nome)"
                    class="mr-2"
                  >
                    <span class="text-white text-caption">
                      {{ getInitials(product.user?.nome) }}
                    </span>
                  </v-avatar>

                  {{ product.user.nome }}
                </v-chip>
              </template>
            </v-tooltip>

            <v-chip
              v-else
              color="grey"
              variant="tonal"
              size="small"
            >
              <v-icon start size="14">mdi-account-off</v-icon>
              Sem usuário
            </v-chip>
          </td>

          <!-- AÇÕES -->
          <td>
            <div class="d-flex justify-center align-center ga-2">

              <!-- EDIT -->
              <v-btn
                icon
                size="small"
                density="compact"
                variant="text"
                color="primary"
                @click="goToEdit(product.id)"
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
                :loading="loadingDelete === product.id"
                @click="deleteProductById(product.id)"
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