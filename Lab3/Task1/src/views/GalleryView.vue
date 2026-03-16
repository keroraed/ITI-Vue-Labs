<template>
  <div class="view-page">
    <h2>Gallery</h2>
    <div class="gallery-grid">
      <div v-for="n in 6" :key="n" class="gallery-item">
        <img :src="`https://picsum.photos/seed/${n + 10}/200/150`" alt="Gallery image" />
      </div>
    </div>
  </div>
</template>

<script>
export default { name: 'GalleryView' }
</script>

<style scoped>
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  margin-top: 15px;
}
.gallery-item img {
  width: 100%;
  border-radius: 8px;
  border: 1px solid rgba(255,180,120,0.2);
}
</style>
