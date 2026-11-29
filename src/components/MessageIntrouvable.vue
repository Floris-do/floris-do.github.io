<script setup>
import flecheDroite from '@/assets/icons/fleches/fleche-d.svg'

defineProps({
  titre: { type: String, required: true },
  message: { type: String, required: true },
  lien: { type: String, default: '/' },
  libelleLien: { type: String, default: "Retour à l'accueil" },
})
</script>

<template>
  <section class="introuvable panneau-verre">
    <h1>{{ titre }}</h1>
    <p>{{ message }}</p>
    <div class="boutons">
      <RouterLink class="bouton bouton--principal" :to="lien">
        {{ libelleLien }} <img class="icone" :src="flecheDroite" alt="" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.introuvable {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
  margin-bottom: var(--section-gap);
  padding: var(--panel-padding-xl);

  & h1 {
    font-size: var(--title-size-section);
    line-height: 1.05;
  }

  & p {
    line-height: 1.65;
    color: var(--teal-dark);
  }
}
</style>