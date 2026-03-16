<template>
  <div class="students-table">
    <table class="table table-striped">
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>City</th>
        <th>Actions</th>
      </tr>

      <tr v-for="student in students" :key="student.id">
        <td>{{ student.id }}</td>
        <td>{{ student.name }}</td>
        <td>{{ student.city }}</td>
        <td>
          <button class="btn btn-sm btn-warning me-2" @click="openEdit(student)">Edit</button>
          <button class="btn btn-sm btn-danger" @click="deleteStudent(student.id)">Delete</button>
        </td>
      </tr>
    </table>

    <div class="d-flex justify-content-between align-items-center">
      <p># of students {{ students.length }}</p>
      <button class="add-btn" @click="showModal = true">Add Student</button>
    </div>

    <AddStudentModal
      v-if="showModal"
      @close="showModal = false"
      @add="addStudent"
    />

    <EditStudentModal
      v-if="editTarget"
      :student="editTarget"
      @close="editTarget = null"
      @save="updateStudent"
    />
  </div>
</template>

<script>
import AddStudentModal from "./AddStudentModal.vue";
import EditStudentModal from "./EditStudentModal.vue";

const API = "http://localhost:3000/students";

export default {
  components: { AddStudentModal, EditStudentModal },

  data() {
    return {
      showModal: false,
      editTarget: null,
      students: [],
    };
  },

  mounted() {
    this.fetchStudents();
  },

  methods: {
    async fetchStudents() {
      const res = await fetch(API);
      this.students = await res.json();
    },

    async addStudent(student) {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: student.name, city: student.city }),
      });
      const created = await res.json();
      this.students.push(created);
      this.showModal = false;
    },

    async deleteStudent(id) {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      this.students = this.students.filter((s) => s.id !== id);
    },

    openEdit(student) {
      this.editTarget = { ...student };
    },

    async updateStudent(updated) {
      await fetch(`${API}/${updated.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      const idx = this.students.findIndex((s) => s.id === updated.id);
      this.students[idx] = updated;
      this.editTarget = null;
    },
  },
};
</script>
