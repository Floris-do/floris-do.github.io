<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import chevronGauche from '@/assets/icons/chevrons/chevron-g/chevron-g.svg'
import chevronGaucheClair from '@/assets/icons/chevrons/chevron-g/chevron-g-light.svg'
import chevronDroit from '@/assets/icons/chevrons/chevron-d/chevron-d.svg'
import chevronDroitClair from '@/assets/icons/chevrons/chevron-d/chevron-d-light.svg'

const props = defineProps({
  images: { type: Array, default: () => [] },
})

// On ne garde que les images qui ont une adresse
const diapositives = computed(() =>
  props.images.filter((image) => image && typeof image.src === 'string' && image.src.trim()),
)
const nombre = computed(() => diapositives.value.length)

const piste = ref(null)
const actif = ref(0)
const manquantes = ref([]) // positions des images qui n'ont pas pu se charger

const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)')

// Fait défiler la piste jusqu'à une image (en bouclant aux extrémités)
function allerA(index) {
  if (nombre.value === 0) return
  const cible = (index + nombre.value) % nombre.value
  piste.value.scrollTo({
    left: cible * piste.value.clientWidth,
    behavior: mouvementReduit.matches ? 'auto' : 'smooth',
  })
}

// Pendant le défilement : retrouve quelle image est affichée
let attente = false
function auDefilement() {
  if (attente) return
  attente = true
  requestAnimationFrame(() => {
    attente = false
    const largeur = piste.value?.clientWidth
    if (!largeur) return
    const index = Math.round(piste.value.scrollLeft / largeur)
    if (index >= 0 && index < nombre.value) {
      actif.value = index
    }
  })
}

// Clavier : flèches gauche et droite, Début et Fin
function auClavier(evenement) {
  const cibles = {
    ArrowLeft: actif.value - 1,
    ArrowRight: actif.value + 1,
    Home: 0,
    End: nombre.value - 1,
  }
  if (!(evenement.key in cibles)) return
  evenement.preventDefault()
  allerA(cibles[evenement.key])
}

// Quand la fenêtre change de taille, on recale la piste sur l'image affichée
function recaler() {
  if (piste.value && nombre.value > 0) {
    piste.value.scrollTo({ left: actif.value * piste.value.clientWidth, behavior: 'auto' })
  }
}

onMounted(() => window.addEventListener('resize', recaler))
onUnmounted(() => window.removeEventListener('resize', recaler))
</script>

<template>
  <section
    v-if="nombre > 0"
    class="detail-carrousel panneau-verre"
    aria-roledescription="carrousel"
    aria-label="Captures du projet"
  >
    <div class="detail-visionneuse">
      <div
        ref="piste"
        class="detail-piste"
        tabindex="0"
        aria-label="Images du projet. Flèches gauche et droite pour naviguer."
        @scroll.passive="auDefilement"
        @keydown="auClavier"
      >
        <figure
          v-for="(image, index) in diapositives"
          :key="image.src"
          class="detail-slide"
          role="group"
          aria-roledescription="diapositive"
          :aria-label="`${index + 1} sur ${nombre}`"
        >
          <img
            v-if="!manquantes.includes(index)"
            :src="image.src"
            :alt="image.alt || ''"
            :loading="index === 0 ? 'eager' : 'lazy'"
            decoding="async"
            @error="manquantes.push(index)"
          />
          <p v-else class="detail-slide-vide">Image à venir</p>
          <figcaption v-if="image.legende">{{ image.legende }}</figcaption>
        </figure>
      </div>

      <template v-if="nombre > 1">
        <button
          class="detail-fleche detail-fleche--prec"
          type="button"
          aria-label="Image précédente"
          @click="allerA(actif - 1)"
        >
          <img class="icone icone--base" :src="chevronGauche" alt="" />
          <img class="icone icone--survol" :src="chevronGaucheClair" alt="" />
        </button>
        <button
          class="detail-fleche detail-fleche--suiv"
          type="button"
          aria-label="Image suivante"
          @click="allerA(actif + 1)"
        >
          <img class="icone icone--base" :src="chevronDroit" alt="" />
          <img class="icone icone--survol" :src="chevronDroitClair" alt="" />
        </button>
      </template>
    </div>

    <div v-if="nombre > 1" class="detail-carrousel-pied">
      <div class="detail-points">
        <button
          v-for="(image, index) in diapositives"
          :key="image.src"
          class="detail-point"
          type="button"
          :aria-label="`Aller à l'image ${index + 1}`"
          :aria-current="index === actif ? 'true' : null"
          @click="allerA(index)"
        ></button>
      </div>
      <p class="detail-compteur" aria-live="polite">{{ actif + 1 }} / {{ nombre }}</p>
    </div>
  </section>
</template>

<style scoped>
.detail-carrousel {
  padding: var(--panel-padding);
}

.detail-compteur {
  font-size: var(--text-size-s);
  color: var(--teal-dark);
}

.detail-visionneuse {
  position: relative;
}

.detail-piste {
  display: flex;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  border-radius: var(--radius-l);

  &::-webkit-scrollbar {
    display: none;
  }

  &:focus-visible {
    outline: 2px solid var(--teal-dark);
    outline-offset: 4px;
  }
}

.detail-slide {
  position: relative;
  flex: 0 0 100%;
  min-width: 0;
  scroll-snap-align: center;
  scroll-snap-stop: always;

  & img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    background: var(--mint);
    border: 1px solid var(--teal-mid);
    border-radius: var(--radius-l);
  }

  & figcaption {
    position: absolute;
    left: var(--space-4);
    bottom: var(--space-4);
    max-width: calc(100% - 2 * var(--space-4));
    padding: var(--space-1) var(--space-4);
    font-family: var(--font-text);
    font-size: var(--text-size-s);
    color: var(--teal-deep);
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-pill);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
  }
}

/* Image manquante : même zone en pointillés que l'aperçu des projets */
.detail-slide-vide {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 9;
  font-size: var(--text-size-s);
  color: var(--teal-dark);
  border: 1px dashed var(--teal-mid);
  border-radius: var(--radius-l);
}

/* Flèches */
.detail-fleche {
  position: absolute;
  top: 50%;
  translate: 0 -50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  color: var(--teal-dark);
  background: var(--glass-bg);
  border: 1.5px solid var(--teal-mid);
  border-radius: var(--radius-pill);
  -webkit-backdrop-filter: var(--glass-blur);
  backdrop-filter: var(--glass-blur);
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    color: var(--mint);
    background: var(--teal-deep);
    border-color: var(--teal-deep);
    box-shadow: var(--shadow-float);
  }

  &:focus-visible {
    outline: 2px solid var(--teal-dark);
    outline-offset: 3px;
  }

  & .icone--survol {
    display: none;
  }

  &:hover .icone--base {
    display: none;
  }

  &:hover .icone--survol {
    display: inline-block;
  }
}

.detail-fleche--prec {
  left: var(--space-3);
}

.detail-fleche--suiv {
  right: var(--space-3);
}

/* Points + compteur */
.detail-carrousel-pied {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding-top: var(--space-4);
}

.detail-points {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.detail-point {
  position: relative;
  width: 12px;
  height: 12px;
  background: transparent;
  border: 1.5px solid var(--teal-mid);
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: background-color 0.2s ease;

  /* Zone de clic agrandie */
  &::before {
    content: '';
    position: absolute;
    inset: -10px;
  }

  &:hover {
    background: color-mix(in srgb, var(--teal-mid) 40%, transparent);
  }

  &[aria-current='true'] {
    background: var(--teal-deep);
    border-color: var(--teal-deep);
  }

  &:focus-visible {
    outline: 2px solid var(--teal-dark);
    outline-offset: 3px;
  }
}

/* ----- Carrousel sur mobile ----- */
@media (max-width: 768px) {
  .detail-carrousel {
    position: relative; /* repère pour placer les flèches dans le pied du panneau */
  }

  /* La visionneuse ne sert plus de repère : les flèches se placent par rapport au panneau */
  .detail-visionneuse {
    position: static;
  }

  .detail-fleche {
    top: auto;
    bottom: var(--panel-padding);
    translate: none;
    width: 40px;
    height: 40px;
    background: color-mix(in srgb, var(--white) 40%, transparent);

    & .icone {
      width: 1.4em;
      height: 1.4em;
    }
  }

  .detail-fleche--prec {
    left: var(--panel-padding);
  }

  .detail-fleche--suiv {
    right: var(--panel-padding);
  }

  /* Pied : points et compteur centrés entre les deux flèches */
  .detail-carrousel-pied {
    flex-direction: column;
    justify-content: center;
    gap: var(--space-2);
    min-height: calc(var(--space-4) + 40px); /* hauteur des flèches + espace au-dessus */
    padding-inline: calc(40px + var(--space-3));
  }

  .detail-points {
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .detail-fleche,
  .detail-point {
    transition: none;
  }
}
</style>