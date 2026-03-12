import axios from 'axios'

const API = 'http://localhost:8080/livros'

// Create
export async function cadastrarLivro(livro) {
    try {
        const response = await axios.post(API, livro)
        return response.data
    } catch (error) {
        console.error('Erro ao cadastrar livro no service:', error)
        throw error
    }
}

// Read
export async function listarLivros() {
    const response = await axios.get(API)
    return response.data
}

// Read for id
export async function buscarLivroPorId(id) {
    const response = await axios.get(`${API}/${id}`)
    return response.data
}

// Update
export async function atualizarLivro(id, livro) {
    const response = await axios.put(`${API}/${id}`, livro)
    return response.data
}

// Delete
export async function deletarLivro(id) {
    const response = await axios.delete(`${API}/${id}`)
    return response.data
}