<template>
<v-container class="mt-8" fluid>
        <v-row class="d-flex justify-center align-center" dense>

          <!-- Card de Cadastrar Livro -->
          <v-col cols="12" sm="6" md="4">
            <v-card color="blue lighten-2" class="pa-6 hoverable" outlined>
              <v-card-title class="text-h5">
                <v-icon left>mdi-plus-box</v-icon>
                Cadastrar Livro
              </v-card-title>
              <v-card-subtitle>Adicionar um novo livro à biblioteca</v-card-subtitle>
              <v-card-actions>
                <v-btn color="primary" to="/cadastrar-livro">
                  Abrir
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>

          <!-- Card de Editar Livro -->
          <v-col cols="12" sm="6" md="4">
            <v-card color="green lighten-2" class="pa-6 hoverable" outlined>
              <v-card-title class="text-h5">
                <v-icon left>mdi-pencil-box</v-icon>
                Editar Livro
              </v-card-title>
              <v-card-subtitle>Alterar ou atualizar informações de um livro</v-card-subtitle>
              <v-card-actions>
                <v-btn color="green darken-2" to="/lista-livro">
                  Abrir
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>

        </v-row>
      </v-container>
      </template>