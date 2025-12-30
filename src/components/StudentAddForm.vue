<script setup>
import { computed, onMounted, ref } from 'vue'
import { getEmojiByMood } from '../utils/emoji'

const emit = defineEmits(['student-submitted'])

const interestOptions = ['sport', 'environnement', 'science', 'technologie', 'actualite']

const lastname = ref('')
const firstname = ref('')
const description = ref('')
const gender = ref('M')
const birthdate = ref('')
const interests = ref([])
const mood = ref(0)
const today = ref('')

const emoji = computed(() => getEmojiByMood(mood.value))

onMounted(() => {
    const now = new Date()
    const jour = ('0' + now.getDate()).slice(-2)
    const mois = ('0' + (now.getMonth() + 1)).slice(-2)
    const annee = now.getFullYear()
    today.value = `${annee}-${mois}-${jour}`
})


function onSubmit() {
    if (!lastname.value || !firstname.value || !description.value || !birthdate.value) {
        alert('Les données nom, prénom, description ou date de naissance sont vides. Veuillez les remplir.')
        return
    }

    const student = {
        lastname: lastname.value,
        firstname: firstname.value,
        description: description.value,
        gender: gender.value,
        birthdate: birthdate.value,      // keep as YYYY-MM-DD (string)
        interests: [...interests.value],
        mood: mood.value,
    }

    emit('student-submitted', student)

    // reset
    lastname.value = ''
    firstname.value = ''
    description.value = ''
    gender.value = 'M'
    birthdate.value = ''
    interests.value = []
    mood.value = 0
}
</script>

<template>
    <form class="student-form container mt-4" @submit.prevent="onSubmit">
        <h1 class="mb-4 text-center">Formulaire d'inscription</h1>

        <div class="row mb-3">
            <div class="col-md-6">
                <label for="lastname" class="form-label">Nom</label>
                <input id="lastname" class="form-control" v-model.trim="lastname" required />
            </div>

            <div class="col-md-6">
                <label for="firstname" class="form-label">Prénom</label>
                <input id="firstname" class="form-control" v-model.trim="firstname" required />
            </div>
        </div>

        <div class="mb-3">
            <label for="description" class="form-label">Description</label>
            <textarea id="description" class="form-control" rows="3" v-model.trim="description" required />
        </div>

        <div class="mb-3">
            <label class="form-label">Sexe :</label>
            <div class="form-check">
                <input id="masculin" class="form-check-input" type="radio" v-model="gender" value="M" name="gender" />
                <label for="masculin" class="form-check-label">M</label>
            </div>
            <div class="form-check">
                <input id="feminin" class="form-check-input" type="radio" v-model="gender" value="F" name="gender" />
                <label for="feminin" class="form-check-label">F</label>
            </div>
            <div class="form-check">
                <input id="autre" class="form-check-input" type="radio" v-model="gender" value="A" name="gender" />
                <label for="autre" class="form-check-label">Autre</label>
            </div>
        </div>

        <div class="mb-3">
            <label class="form-label">Centres d'intérêt :</label>
            <div class="form-check" v-for="interest in interestOptions" :key="interest">
                <input class="form-check-input" type="checkbox" :id="interest" v-model="interests" :value="interest" />
                <label class="form-check-label text-capitalize" :for="interest">{{ interest }}</label>
            </div>
        </div>

        <div class="mb-3">
            <label for="birthdate" class="form-label">Date de naissance :</label>
            <input id="birthdate" type="date" class="form-control" v-model="birthdate" :max="today" required />
        </div>

        <div class="mb-3">
            <label for="mood" class="form-label">Caractère (0-100)</label>
            <input id="mood" type="range" class="form-range" min="0" max="100" step="1" v-model.number="mood" />
            <div class="d-flex justify-content-between small text-muted">
                <span>0</span>
                <span class="fw-semibold">{{ mood }} / 100 <span class="ms-2"
                        style="font-size: 1.25rem">{{ emoji }}</span></span>
                <span>100</span>
            </div>
        </div>

        <button class="btn btn-primary w-100" type="submit">Ajouter</button>
    </form>
</template>