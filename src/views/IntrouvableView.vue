<script setup>
import MessageIntrouvable from '@/components/MessageIntrouvable.vue'
</script>

<template>
  <main class="page-introuvable">
    <MessageIntrouvable
      class="message"
      titre="Page introuvable"
      message="Cette page n'existe pas ou a été déplacée."
    />
  </main>
</template>

<style scoped>
.page-introuvable {
  display: flex;
  align-items: center; /* centrage vertical */
  justify-content: center; /* centrage horizontal */
}

.message {
  width: min(100%, 42rem); /* sinon le bloc se réduit à la taille de son contenu */
  margin-bottom: 0; /* retire la marge du composant, qui décalerait le centrage */
}
</style>