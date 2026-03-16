<template>
  <div class="modal-backdrop">
    <div class="modal-box">
      <h4 class="mb-3">Add Student</h4>

      <input
        v-model="name"
        class="form-control mb-2"
        placeholder="Student Name"
      />

      <input v-model="city" class="form-control mb-3" placeholder="City" />

      <div class="d-flex justify-content-between">
        <button class="btn btn-success" @click="addStudent">Add</button>

        <button class="btn btn-secondary" @click="$emit('close')">
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      name: "",
      city: "",
    };
  },

  methods: {
    addStudent() {
      this.$emit("add", {
        id: Date.now(),
        name: this.name,
        city: this.city,
      });
    },
  },
};
</script>
