# Exercice récapitulatif - Vue 3 + Vite (Composition API)

## Objectif

Construire une petite application Vue 3 permettant :

- d’ajouter des étudiants via un formulaire
- d’afficher dynamiquement la liste des étudiants

## Stack

- Vue 3
- Vite
- Composition API (`<script setup>`)
- Bootstrap (CDN)

## Installation

```bash
npm install
npm run dev
```

## Arborescence (référence)

```
students-vue3/
├── index.html
├── package.json
└── src/
    ├── App.vue
    ├── main.js
    ├── style.css
    ├── components/
    │   ├── StudentAddForm.vue
    │   └── StudentDesc.vue
    └── utils/
        └── emoji.js
```

## Fonctionnement

- `App.vue` contient l’état global `students`
- `StudentAddForm.vue` gère le formulaire et émet `student-submitted`
- `StudentDesc.vue` reçoit `students` via `props` et affiche la liste
- `utils/emoji.js` expose `getEmojiByMood` (importée dans les composants)

## Concepts Vue utilisés

- `ref`, `computed`
- `props`, `emit`
- `v-model`, `v-for`
- `onMounted`

## Bonnes pratiques

- Composants spécialisés et réutilisables
- Communication parent/enfant explicite
- Logique séparée du template
