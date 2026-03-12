<template>
  <v-container>
    <v-data-table
      :headers="headers"
      :items="livros"
    >

      <template v-slot:item.acoes="{ item }">
        <v-btn
          color="primary"
          size="small"
          @click="editarLivro(item)"
        >
          Editar
        </v-btn>
      </template>

    </v-data-table>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { listarLivros as listarLivrosAPI } from '@/service/LivroService'

const router = useRouter()

const headers = [
  { title: 'ID', key: 'id' },
  { title: 'Título', key: 'titulo' },
  { title: 'Descrição', key: 'descricao' },
  { title: 'Ações', key: 'acoes', sortable: false }
]

const livros = ref([])

async function carregarLivros() {
  try {
    livros.value = await listarLivrosAPI()
  } catch (error) {
    console.error('Erro ao carregar livros:', error)
  }
}

function editarLivro(livro) {
  router.push({
    name: 'editar',
    params: { id: livro.id }
  })
}

onMounted(carregarLivros)
</script>