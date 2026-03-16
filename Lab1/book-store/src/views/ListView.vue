<template>
  <div class="card">
    <div class="card-body">
      <RouterLink to="/" class="btn btn-outline-primary mb-3">Back to Books</RouterLink>
      <h2 class="card-title mb-4">Books in My List</h2>
      <div v-if="addedBooks.length === 0" class="alert alert-info text-center" role="alert">
        <h5>No books added yet</h5>
        <p class="mb-0">Go back and add some books to your list!</p>
      </div>
      <div v-else class="list-group">
        <div v-for="book in addedBooks" :key="book.id" class="list-group-item">
          <div class="d-flex gap-3">
            <img :src="book.image" :alt="book.title" class="list-item-image">
            <div class="list-item-content">
              <h5 class="mb-2">{{ book.title }}</h5>
              <p class="mb-1"><small><strong>Category:</strong> {{ book.category }}</small></p>
              <p class="mb-1"><small><strong>Author:</strong> {{ book.author }}</small></p>
              <p class="mb-1"><small><strong>Price:</strong> <span class="text-success fw-bold">${{ book.price }}</span></small></p>
              <p class="mb-2"><small><strong>Pages:</strong> {{ book.pages }}</small></p>
              <button class="btn btn-sm btn-danger" @click="deleteFromList(book.id)">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { addedBooks, deleteFromList } from '../store.js'
</script>

<style scoped>
.list-item-image {
  width: 120px;
  height: 180px;
  object-fit: cover;
  border-radius: 5px;
  flex-shrink: 0;
}
.list-item-content {
  flex: 1;
}
</style>
