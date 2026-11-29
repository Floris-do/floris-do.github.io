<script setup>
import { ref } from 'vue'
import { deuxChiffres } from '@/utils/formatage'
import chevronBas from '@/assets/icons/chevrons/chevron-b.svg'

defineProps({
  projets: { type: Array, required: true },
})

const ouvert = ref(false)
</script>

<template>
  <details class="detail-suite panneau-verre" :open="ouvert" @toggle="ouvert = $event.target.open">
    <summary class="detail-suite-entete">
      <h2>Continuer la visite</h2>
      <span class="bouton bouton--principal">
        Choisir un autre projet <img class="icone" :src="chevronBas" alt="" />
      </span>
    </summary>

    <ul class="detail-suite-liste">
      <li v-for="(projet, index) in projets" :key="projet.id">
        <RouterLink class="detail-suite-lien" :to="`/projet/${projet.id}`" @click="ouvert = false">
          <span class="detail-suite-num">{{ deuxChiffres(index + 1) }}</span>
          <span class="detail-suite-nom">{{ projet.nom }}</span>
        </RouterLink>
      </li>
    </ul>
  </details>
</template>

<style scoped>
.detail-suite {
  padding: var(--panel-padding);
}

/* Ligne cliquable (summary) : titre à gauche, faux bouton à droite */
.detail-suite-entete {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4) var(--space-5);
  list-style: none;
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  & h2 {
    font-size: var(--title-size-sub);
    line-height: 1.1;
  }

  & .bouton img {
    transition:
      transform 0.2s ease,
      rotate 0.2s ease;
  }

  &:focus-visible {
    outline: none;
  }

  &:focus-visible .bouton {
    outline: 2px solid var(--teal-dark);
    outline-offset: 3px;
  }
}

/* La flèche se retourne quand la liste est ouverte */
.detail-suite[open] .detail-suite-entete .bouton img {
  rotate: 180deg;
}

/* Liste des projets : dans le même panneau, sous le titre */
.detail-suite-liste {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
  gap: var(--space-3);
  padding-top: var(--space-5);
  list-style: none;
}

.detail-suite-lien {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 48px;
  padding: var(--space-2) var(--space-5);
  font-size: var(--text-size-s);
  color: var(--teal-dark);
  text-decoration: none;
  background: color-mix(in srgb, var(--white) 40%, transparent);
  border: 1.5px solid var(--teal-mid);
  border-radius: var(--radius-pill);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    color: var(--mint);
    background: var(--teal-deep);
    border-color: var(--teal-deep);
    transform: translateY(-2px);
    box-shadow: var(--shadow-float);
  }

  &:focus-visible {
    outline: 2px solid var(--teal-dark);
    outline-offset: 3px;
  }

  /* Projet actuellement affiché */
  &[aria-current='page'] {
    color: var(--teal-deep);
    background: color-mix(in srgb, var(--mint) 85%, transparent);
    border-color: var(--teal-deep);
  }
}

.detail-suite-num,
.detail-suite-nom {
  font-family: var(--font-text);
  font-size: inherit;
  color: inherit;
}

.detail-suite-num {
  opacity: 0.7;
}

@media (prefers-reduced-motion: reduce) {
  .detail-suite-lien,
  .detail-suite-entete .bouton img {
    transition: none;
  }

  .detail-suite-lien:hover {
    transform: none;
  }
}
</style>