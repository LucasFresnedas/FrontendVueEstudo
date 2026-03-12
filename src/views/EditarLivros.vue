<template>
  <v-container class="d-flex align-center justify-center fill-height">
    <v-card width="420" elevation="8" rounded="xl">

      <v-card-title class="text-h5 text-center py-4">
        <v-icon color="primary" class="me-2">mdi-book-plus</v-icon>
        Editar Livro
      </v-card-title>

      <v-divider></v-divider>

      <v-card-text>
        <v-form @submit.prevent="salvarLivro">

          <v-text-field
            v-model="livro.titulo"
            label="Título do Livro"
            prepend-inner-icon="mdi-book-open-variant"
            variant="outlined"
            class="mb-3"
          />

          <v-text-field
            v-model="livro.descricao"
            label="Descrição / Sinopse"
            prepend-inner-icon="mdi-book"
            variant="outlined"
          />

          <v-btn
            class="mt-4"
            color="primary"
            type="submit"
            block
            size="large"
            rounded="lg"
          >
            <v-icon start>mdi-check-bold</v-icon>
            Salvar Alterações
          </v-btn>

        </v-form>

        <v-btn
          class="mt-4"
          color="red"
          block
          size="large"
          rounded="lg"
          @click="removerLivro"
        >
          <v-icon start>mdi-trash-can</v-icon>
          Deletar Livro
        </v-btn>

      </v-card-text>

    </v-card>
  </v-container>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { buscarLivroPorId, atualizarLivro, deletarLivro } from '@/service/LivroService'

const route = useRoute()
const router = useRouter()
const id = route.params.id

// Estado do livro
const livro = reactive({
  titulo: '',
  descricao: ''
})

// Chamada da API para chamar o livro solicitado
async function carregarLivro() {
  try {
    const data = await buscarLivroPorId(id)
    livro.titulo = data.titulo
    livro.descricao = data.descricao
  } catch (error) {
    console.error('Erro ao carregar livro:', error)
    alert('Erro ao carregar o livro')
  }
}

// Chamada da API para atualizar o livro
async function salvarLivro() {
  try {
    await atualizarLivro(id, livro)
    alert('Livro atualizado com sucesso')
    router.push({ name: 'lista' })
  } catch (error) {
    console.error('Erro ao atualizar livro:', error)
    alert('Erro ao atualizar o livro')
  }
}

// Chamada da API para deletar o livro
async function removerLivro() {
  try {
    await deletarLivro(id)
    alert('Livro deletado com sucesso')
    router.push({ name: 'lista' })
  } catch (error) {
    console.error('Erro ao deletar livro:', error)
    alert('Erro ao deletar o livro')
  }
}

// Executa ao montar o componente
onMounted(carregarLivro)
</script>