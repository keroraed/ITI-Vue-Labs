<template>
  <div class="modal-backdrop">
    <div class="modal-box">
      <h4 class="mb-3">Edit Student</h4>

      <input v-model="form.name" class="form-control mb-2" placeholder="Student Name" />
      <input v-model="form.city" class="form-control mb-3" placeholder="City" />

      <div class="d-flex justify-content-between">
        <button class="btn btn-warning" @click="save">Save</button>
        <button class="btn btn-secondary" @click="$emit('close')">Cancel</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['student'],
  emits: ['save', 'close'],

  data() {
    return {
      form: { ...this.student },
    }
  },

  methods: {
    save() {
      this.$emit('save', { ...this.form })
    },
  },
}
</script>
