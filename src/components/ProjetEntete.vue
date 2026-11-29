<script setup>
import { computed } from 'vue'
import PastillesListe from '@/components/PastillesListe.vue'
import { deuxChiffres } from '@/utils/formatage'
import flecheGauche from '@/assets/icons/fleches/fleche-g/fleche-g.svg'
import flecheGaucheSombre from '@/assets/icons/fleches/fleche-g/fleche-g-dark.svg'
import iconeNouvelOnglet from '@/assets/icons/new-onglet.svg'

const props = defineProps({
  projet: { type: Object, required: true },
  numero: { type: Number, required: true },
  total: { type: Number, required: true },
})

const aDesTechnos = computed(() => props.projet.technos?.length > 0)
const aUneFiche = computed(() =>
  Boolean(props.projet.role || props.projet.statut || aDesTechnos.value),
)
</script>

<template>
  <div class="detail-entete panneau-verre">
    <!-- Colonne de gauche : titre, résumé, boutons -->
    <div class="detail-entete-texte">
      <RouterLink class="detail-retour" to="/#projets">
        <img class="icone icone--base fleche-gauche" :src="flecheGauche" alt="" />
        <img class="icone icone--survol fleche-gauche" :src="flecheGaucheSombre" alt="" />
        Tous les projets
      </RouterLink>

      <p class="detail-compteur">{{ deuxChiffres(numero) }} / {{ deuxChiffres(total) }}</p>
      <h1>{{ projet.nom }}</h1>
      <p v-if="projet.description" class="detail-description">{{ projet.description }}</p>

      <div class="boutons">
        <a
          v-if="projet.site"
          class="bouton bouton--principal"
          :href="projet.site"
          target="_blank"
          rel="noopener noreferrer"
        >
          Voir le site <img class="icone" :src="iconeNouvelOnglet" alt="" />
        </a>
        <a
          v-if="projet.code"
          class="bouton bouton--secondaire"
          :href="projet.code"
          target="_blank"
          rel="noopener noreferrer"
        >
          Voir le code
        </a>
      </div>
    </div>

    <!-- Colonne de droite : fiche du projet -->
    <div v-if="aUneFiche" class="detail-fiche">
      <div v-if="projet.role" class="detail-fiche-ligne">
        <p class="detail-etiquette">Rôle</p>
        <p class="detail-fiche-valeur">{{ projet.role }}</p>
      </div>
      <div v-if="projet.statut" class="detail-fiche-ligne">
        <p class="detail-etiquette">Statut</p>
        <p class="detail-fiche-valeur">{{ projet.statut }}</p>
      </div>
      <div v-if="aDesTechnos" class="detail-fiche-ligne">
        <p class="detail-etiquette">Technologies utilisées</p>
        <PastillesListe :elements="projet.technos" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-entete {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-5) clamp(2rem, 5vw, 3.5rem);
  padding: var(--panel-padding-xl);
}

.detail-entete-texte {
  flex: 1 1 22rem;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);

  & h1 {
    font-size: var(--title-size-section);
    line-height: 1.05;
    overflow-wrap: anywhere;
  }
}

.detail-compteur,
.detail-etiquette {
  font-size: var(--text-size-s);
  color: var(--teal-dark);
}

.detail-description {
  max-width: 60ch;
  line-height: 1.65;
  color: var(--teal-dark);
}

.detail-retour {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-size-s);
  color: var(--teal-dark);
  text-decoration: none;

  & .icone--survol {
    display: none;
  }

  &:hover {
    color: var(--teal-deep);

    & .icone--base {
      display: none;
    }
    & .icone--survol {
      display: inline-block;
    }
  }

  &:focus-visible {
    outline: 2px solid var(--teal-dark);
    outline-offset: 3px;
    border-radius: var(--radius-m);
  }
}

/* Fiche : rôle, statut, technologies */
.detail-fiche {
  flex: 1 1 20rem;
  min-width: 0;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  padding: var(--space-2) var(--space-5);
  background: color-mix(in srgb, var(--mint) 85%, transparent);
  border: 1px solid var(--teal-mid);
  border-radius: var(--radius-l);
}

.detail-fiche-ligne {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding-block: var(--space-4);
}

/* Filet entre deux lignes visibles */
.detail-fiche-ligne + .detail-fiche-ligne {
  border-top: 1px solid color-mix(in srgb, var(--teal-mid) 35%, transparent);
}

.detail-fiche-valeur {
  color: var(--teal-deep);
}

@media (max-width: 700px) {
  .detail-fiche {
    max-width: none;
  }
}
</style>