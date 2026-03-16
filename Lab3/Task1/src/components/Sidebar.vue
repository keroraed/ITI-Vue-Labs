<template>
  <ul class="sidebar list-group">
    <router-link to="/" custom v-slot="{ navigate, isExactActive }">
      <li @click="navigate" class="list-group-item" :class="{ active: isExactActive }">Home</li>
    </router-link>
    <router-link to="/contact" custom v-slot="{ navigate, isActive }">
      <li @click="navigate" class="list-group-item" :class="{ active: isActive }">Contact</li>
    </router-link>
    <router-link to="/about" custom v-slot="{ navigate, isActive }">
      <li @click="navigate" class="list-group-item" :class="{ active: isActive }">About</li>
    </router-link>
    <router-link to="/gallery" custom v-slot="{ navigate, isActive }">
      <li @click="navigate" class="list-group-item" :class="{ active: isActive }">Gallery</li>
    </router-link>
  </ul>
</template>

<script>
export default {
  name: "Sidebar",
};
</script>
