<template>
  <div>
    <div class="row g-4">
      <div v-for="book in books" :key="book.id" class="col-md-6 col-lg-4">
        <div :class="['card', 'book-card', 'h-100', book.pages > 300 ? 'high-pages' : 'low-pages']">
          <img :src="book.image" :alt="book.title" class="card-img-top book-image">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ book.title }}</h5>
            <p class="card-text mb-2"><small><strong>Category:</strong> {{ book.category }}</small></p>
            <p class="card-text mb-2"><small><strong>Author:</strong> {{ book.author }}</small></p>
            <p class="card-text mb-2"><small><strong>Price:</strong> <span class="text-success fw-bold">${{ book.price }}</span></small></p>
            <p class="card-text mb-3"><small><strong>Pages:</strong> {{ book.pages }}</small></p>
            <button
              class="btn mt-auto"
              :class="isBookAdded(book.id) ? 'btn-secondary' : 'btn-success'"
              @click="addToList(book)"
              :disabled="isBookAdded(book.id)"
            >
              {{ isBookAdded(book.id) ? 'Added' : 'Add to List' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { isBookAdded, addToList } from '../store.js'

const books = ref([
  { id: 1, title: 'The Great Gatsby', category: 'Fiction', author: 'F. Scott Fitzgerald', price: 12.99, pages: 180, image: 'https://images-na.ssl-images-amazon.com/images/P/0743273567.01.L.jpg' },
  { id: 2, title: 'To Kill a Mockingbird', category: 'Classic', author: 'Harper Lee', price: 14.99, pages: 281, image: 'https://images-na.ssl-images-amazon.com/images/P/0061120894.01.L.jpg' },
  { id: 3, title: 'Python Programming', category: 'Programming', author: 'Mark Lutz', price: 59.99, pages: 1500, image: 'https://images-na.ssl-images-amazon.com/images/P/B0DCVVBVPF.01.L.jpg' },
  { id: 4, title: 'The Hobbit', category: 'Fantasy', author: 'J.R.R. Tolkien', price: 16.99, pages: 310, image: 'https://images-na.ssl-images-amazon.com/images/P/0547928211.01.L.jpg' },
  { id: 5, title: 'Atomic Habits', category: 'Self-help', author: 'James Clear', price: 18.99, pages: 320, image: 'https://images-na.ssl-images-amazon.com/images/P/0735211299.01.L.jpg' },
  { id: 6, title: 'Clean Code', category: 'Programming', author: 'Robert C. Martin', price: 45.99, pages: 464, image: 'https://images-na.ssl-images-amazon.com/images/P/0132350882.01.L.jpg' },
  { id: 7, title: 'The Catcher in the Rye', category: 'Fiction', author: 'J.D. Salinger', price: 15.99, pages: 277, image: 'https://images-na.ssl-images-amazon.com/images/P/0316769174.01.L.jpg' },
  { id: 8, title: 'Dune', category: 'Science Fiction', author: 'Frank Herbert', price: 17.99, pages: 688, image: 'https://images-na.ssl-images-amazon.com/images/P/0441172717.01.L.jpg' },
])
</script>

<style scoped>
.book-image {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 10px;
}
.book-card {
  transition: transform 0.3s, box-shadow 0.3s;
  border: none;
}
.book-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2) !important;
}
.book-card.low-pages {
  background: linear-gradient(135deg, #f9f9f9 0%, #fdfdfd 100%);
}
.book-card.high-pages {
  background: linear-gradient(135deg, #b2b8e1 0%, #e2dadb 100%);
}
</style>
