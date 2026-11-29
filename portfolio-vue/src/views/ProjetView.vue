<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import ProjetEntete from '@/components/ProjetEntete.vue'
import ProjetSections from '@/components/ProjetSections.vue'
import CarrouselImages from '@/components/CarrouselImages.vue'
import ProjetSuite from '@/components/ProjetSuite.vue'
import flecheDroite from '@/assets/icons/fleches/fleche-d.svg'
import projets from '@/data/liste-projets.json'

const route = useRoute()

const index = computed(() => projets.findIndex((projet) => projet.id === route.params.id))
const projet = computed(() => (index.value === -1 ? null : projets[index.value]))

// Titre de l'onglet du navigateur
watch(
  projet,
  (courant) => {
    const nom = courant ? courant.nom : 'Projet introuvable'
    document.title = `${nom} | Portfolio Floris Doreau`
  },
  { immediate: true },
)
</script>

<template>
  <main>
    <article v-if="projet" :key="projet.id" class="detail">
      <ProjetEntete :projet="projet" :numero="index + 1" :total="projets.length" />
      <CarrouselImages :images="projet.images" />
      <ProjetSections :sections="projet.sections" />
      <ProjetSuite :projets="projets" />
    </article>

    <section v-else class="detail-introuvable panneau-verre">
      <h1>Projet introuvable</h1>
      <p>
        Aucun projet ne correspond à « {{ route.params.id }} ». Il a peut-être été déplacé ou
        renommé.
      </p>
      <div class="boutons">
        <RouterLink class="bouton bouton--principal" to="/#projets">
          Retour aux projets <img class="icone" :src="flecheDroite" alt="" />
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.detail {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  margin-bottom: var(--section-gap);
  animation: detail-apparition 0.35s ease both;
}

.detail > * {
  min-width: 0;
}

@keyframes detail-apparition {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.detail-introuvable {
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

@media (prefers-reduced-motion: reduce) {
  .detail {
    animation: none;
  }
}
</style>
