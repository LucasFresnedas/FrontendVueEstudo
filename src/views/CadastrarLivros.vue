<template>
  <v-container class="d-flex align-center justify-center fill-height">
    <v-card width="420" elevation="8" rounded="xl">

      <v-card-title class="text-h5 text-center py-4">
        <v-icon color="primary" class="me-2">mdi-book-plus</v-icon>
        Cadastro de Livro
      </v-card-title>

      <v-divider></v-divider>

      <v-card-text>
        <v-form @submit.prevent="cadastrarLivro">

          <v-text-field
            v-model="titulo"
            label="Título do Livro"
            prepend-inner-icon="mdi-book-open-variant"
            variant="outlined"
            class="mb-3"
          />

          <v-text-field
            v-model="descricao"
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
            Cadastrar Livro
          </v-btn>

        </v-form>
      </v-card-text>

    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { cadastrarLivro as cadastrarLivroAPI } from '@/service/LivroService'

const titulo = ref('')
const descricao = ref('')

async function cadastrarLivro() {
  const livro = { titulo: titulo.value, descricao: descricao.value }

  try {
    const data = await cadastrarLivroAPI(livro)
    console.log('Livro salvo', data)

    // Limpa o formulário
    titulo.value = ''
    descricao.value = ''

    alert('Livro cadastrado com sucesso')
  } catch (error) {
    console.error('Erro ao salvar livro no componente:', error)
    alert('Erro ao cadastrar livro')
  }
}
</script>