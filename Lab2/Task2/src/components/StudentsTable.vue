<template>
  <div class="students-table">
    <table class="table table-striped">
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>City</th>
      </tr>

      <tr v-for="student in students" :key="student.id">
        <td>{{ student.id }}</td>
        <td>{{ student.name }}</td>
        <td>{{ student.city }}</td>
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
  </div>
</template>

<script>
import AddStudentModal from "./AddStudentModal.vue";

export default {
  components: {
    AddStudentModal,
  },

  data() {
    return {
      showModal: false,

      students: [
        { id: 100, name: "Ahmed", city: "Assiut" },
        { id: 200, name: "Abd el rahman", city: "Cairo" },
        { id: 300, name: "Islam", city: "Alexandria" },
        { id: 400, name: "Khaled", city: "Minia" },
        { id: 500, name: "Ali", city: "Aswan" },
      ],
    };
  },

  methods: {
    addStudent(student) {
      this.students.push(student);
      this.showModal = false;
    },
  },
};
</script>
