<script setup>
import { getEmojiByMood } from '../utils/emoji'

defineProps({
    students: {
        type: Array,
        required: true,
    },
})

function displayDescription(desc) {
    if (!desc) return ''
    if (desc.length > 100) return desc.substring(0, 100) + '...'
    return desc
}

function displayCompleteName(firstname, lastname) {
    return `${firstname ?? ''} ${lastname ?? ''}`.trim()
}

function formatDate(date) {
    if (!date) return ''

    // If already a Date object and valid:
    if (date instanceof Date && !Number.isNaN(date.getTime())) {
        return date.toLocaleDateString('fr-CH')
    }

    // Otherwise treat it as a string like "YYYY-MM-DD"
    const d = new Date(date)
    if (Number.isNaN(d.getTime())) return String(date)
    return d.toLocaleDateString('fr-CH')
}
</script>

<template>
    <h1 style="text-align:center" v-if="students.length > 0">Liste des étudiants</h1>

    <div class="container">
        <div class="row">
            <div class="col-12 col-lg-4 col-md-4 mb-4" v-for="(student, index) in students" :key="index">
                <div class="card h-100">
                    <div class="card-body">
                        <h5 class="card-title">
                            {{ displayCompleteName(student.firstname, student.lastname) }}
                        </h5>

                        <p class="card-text">
                            <strong>Description :</strong> {{ displayDescription(student.description) }}
                        </p>

                        <p class="card-text">
                            <strong>Genre : </strong>
                            <span v-if="student.gender === 'F'">Féminin</span>
                            <span v-else-if="student.gender === 'M'">Masculin</span>
                            <span v-else>Autre</span>
                        </p>

                        <p class="card-text">
                            <strong>Centres d'intérêt :</strong>
                            {{ (student.interests || []).join(', ') }}
                        </p>

                        <p class="card-text">
                            <strong>Date de naissance :</strong> {{ formatDate(student.birthdate) }}
                        </p>

                        <p class="card-text">
                            <strong>Caractère :</strong> {{ getEmojiByMood(student.mood) }}
                        </p>

                        <p class="card-text">
                            <strong>photo :</strong>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>