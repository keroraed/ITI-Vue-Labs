import { ref } from 'vue'

export const addedBooks = ref([])

export function isBookAdded(bookId) {
  return addedBooks.value.some(book => book.id === bookId)
}

export function addToList(book) {
  if (!isBookAdded(book.id)) {
    addedBooks.value.push(book)
  }
}

export function deleteFromList(bookId) {
  addedBooks.value = addedBooks.value.filter(book => book.id !== bookId)
}
