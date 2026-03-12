<template>
  <v-app>
    <!-- Barra superior -->
    <v-app-bar color="black" dark>
      <v-app-bar-nav-icon></v-app-bar-nav-icon>
      <v-app-bar-title>Biblioteca API</v-app-bar-title>

      <v-spacer></v-spacer>
      <v-btn color="Dark" to="/home">
        <v-icon start>mdi-home</v-icon>Ir para Home
      </v-btn>
      <v-btn icon>
        <v-icon>mdi-magnify</v-icon>
      </v-btn>

      <v-btn icon>
        <v-icon>mdi-dots-vertical</v-icon>
      </v-btn>
    </v-app-bar>

    <!-- Conteúdo principal que será inicializado por outras views -->
    <v-main>
    <router-view></router-view>
    </v-main>
  </v-app>
</template>