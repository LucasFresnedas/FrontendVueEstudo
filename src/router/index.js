// Imports das rotas
import { createRouter, createWebHistory } from "vue-router"
import CadastrarLivro from "../views/CadastrarLivros.vue"
import ListaLivros from "../views/ListarLivros.vue"
import EditarLivro from "../views/EditarLivros.vue"
import Home from "../views/Home.vue"

// Definição das rotas
const routes = [
    {
        path: "/cadastrar-livro",
        name: "cadastrar",
        component: CadastrarLivro
    },
    {
        path: "/lista-livro",
        name: "lista",
        component: ListaLivros
    },
    {
        path: "/editar-livro/:id",
        name: "editar",
        component: EditarLivro
    },
    {
        path: "/home",
        name: "home",
        component: Home
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router