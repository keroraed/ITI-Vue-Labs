<template>
  <div id="app">
    <div class="card header-card mb-4">
      <div class="card-body d-flex justify-content-between align-items-center">
        <h1 class="mb-0">Book Store</h1>
        <RouterLink to="/list" class="btn btn-primary">
          List <span class="badge bg-success ms-2">{{ addedBooks.length }}</span>
        </RouterLink>
      </div>
    </div>
    <RouterView />
  </div>
</template>

<script setup>
import { addedBooks } from './store.js'
</script>

<style>
body {
  background: linear-gradient(135deg, #011054);
  min-height: 100vh;
  padding: 20px;
}
#app {
  max-width: 1200px;
  margin: 0 auto;
}
.header-card {
  border: none;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
</style>
