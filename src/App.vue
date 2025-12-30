<script setup>
import { ref } from 'vue'
import StudentAddForm from './components/StudentAddForm.vue'
import StudentDesc from './components/StudentDesc.vue'

const students = ref([])

function addStudent(student) {
  students.value.push(student)
}
</script>

<template>
  <div class="container py-4">
    <StudentDesc :students="students" />

    <StudentAddForm @student-submitted="addStudent" />
  </div>
</template>

<style scoped></style>
