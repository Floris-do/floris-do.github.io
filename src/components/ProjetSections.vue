<script setup>
defineProps({
  sections: { type: Array, default: () => [] },
})
</script>

<template>
  <div v-if="sections.length" class="detail-texte panneau-verre">
    <section v-for="(section, index) in sections" :key="index" class="detail-section">
      <h2 v-if="section.titre">{{ section.titre }}</h2>
      <div class="detail-section-corps">
        <p v-for="(paragraphe, rang) in section.paragraphes" :key="rang">{{ paragraphe }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.detail-texte {
  padding: var(--panel-padding-xl);
}

.detail-section {
  display: grid;
  gap: var(--space-3) clamp(2rem, 5vw, 4rem);
  padding-block: var(--space-5);

  & h2 {
    font-size: var(--title-size-sub);
    line-height: 1.1;
  }
}

.detail-section:first-child {
  padding-top: 0;
}

.detail-section:last-child {
  padding-bottom: 0;
}

.detail-section + .detail-section {
  border-top: 1px solid color-mix(in srgb, var(--teal-mid) 35%, transparent);
}

.detail-section-corps {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);

  & p {
    max-width: 70ch;
    line-height: 1.65;
    color: var(--teal-dark);
  }
}

@media (min-width: 900px) {
  .detail-section {
    grid-template-columns: minmax(10rem, 1fr) 2fr;
  }
}
</style>