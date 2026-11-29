<script setup>
import { computed } from 'vue'
import ContactLiens from '@/components/ContactLiens.vue'
import ChampFormulaire from '@/components/ChampFormulaire.vue'
import { useFormulaireContact } from '@/composables/useFormulaireContact'
import iconeSucces from '@/assets/icons/check/validation.svg'
import iconeAvertissement from '@/assets/icons/check/warning.svg'

const { champs, erreurs, piege, statut, envoiEnCours, valider, envoyer } = useFormulaireContact()

const iconeStatut = computed(() =>
  statut.value.type === 'success' ? iconeSucces : iconeAvertissement,
)
</script>

<template>
  <section id="contact" class="contact">
    <div class="section-entete panneau-verre">
      <h2>Me contacter</h2>
      <p>Une question, une proposition de projet ? Écrivez-moi.</p>
      <ContactLiens />
    </div>

    <form class="contact-form panneau-verre" novalidate @submit.prevent="envoyer">
      <ChampFormulaire
        id="author"
        label="Auteur du message"
        v-model="champs.author"
        placeholder="Votre nom/prénom ou entreprise"
        autocomplete="name"
        :maxlength="100"
        :erreur="erreurs.author"
        @quitter="valider('author')"
      />

      <ChampFormulaire
        id="reply_to"
        label="Adresse e-mail"
        type="email"
        v-model="champs.reply_to"
        placeholder="exemple@contact.com"
        autocomplete="email"
        :maxlength="150"
        :erreur="erreurs.reply_to"
        @quitter="valider('reply_to')"
      />

      <ChampFormulaire
        id="subject"
        label="Sujet"
        v-model="champs.subject"
        placeholder="Exemple : proposition de projet, collaboration…"
        :maxlength="150"
        :erreur="erreurs.subject"
        @quitter="valider('subject')"
      />

      <ChampFormulaire
        id="message"
        label="Message"
        multiligne
        v-model="champs.message"
        placeholder="Décrivez votre projet ou votre demande…"
        :maxlength="3000"
        :erreur="erreurs.message"
        @quitter="valider('message')"
      />

      <!-- Piège anti-robots (honeypot) : invisible pour les humains, ne pas supprimer -->
      <div class="hp" aria-hidden="true">
        <label for="website">Ne pas remplir ce champ</label>
        <input id="website" name="website" type="text" tabindex="-1" autocomplete="off" v-model="piege" />
      </div>

      <p class="form-notice">
        En envoyant ce message, vous acceptez que ces informations soient utilisées pour vous
        répondre. Voir les
        <RouterLink to="/mentions-legales#donnees-personnelles">mentions légales</RouterLink>.
      </p>

      <button type="submit" class="form-submit" :disabled="envoiEnCours">
        {{ envoiEnCours ? 'Envoi en cours…' : 'Envoyer' }}
      </button>

      <p
        class="form-status"
        :class="statut.type ? `form-status--${statut.type}` : null"
        role="status"
        aria-live="polite"
      >
        <template v-if="statut.texte">
          <img class="icone" :src="iconeStatut" alt="" />
          {{ statut.texte }}
        </template>
      </p>
    </form>
  </section>
</template>

<style scoped>
.contact {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  margin-top: var(--section-gap); /* pas de marge en bas : le footer gère l'espace */
}

.contact-form {
  /* position + overflow : le champ piège .hp reste dans le panneau */
  position: relative;
  overflow: hidden;
  display: grid;
  gap: var(--space-1);
  padding: var(--panel-padding);
}

/* ----- Mention RGPD ----- */
.form-notice {
  margin: 0 0 var(--space-2);
  font-size: var(--text-size-s);
  line-height: 1.4;
  color: var(--teal-dark);

  & a {
    font-size: inherit;
    color: var(--teal-deep);
    text-decoration: underline;
    text-underline-offset: 2px;
  }
}

/* ----- Bouton : pilule, avec une flèche qui apparaît au survol ----- */
.form-submit {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  height: 2.75rem;
  padding: 0 var(--space-5);

  font-family: var(--font-text);
  font-size: var(--text-size);
  font-weight: 700;
  color: var(--mint);
  cursor: pointer;

  background: var(--teal-deep);
  border: 0;
  border-radius: var(--radius-pill);
  box-shadow: var(--shadow-float);
  transition:
    background 0.3s ease,
    transform 0.3s ease,
    box-shadow 0.3s ease;

  &::after {
    content: '→';
    max-width: 0;
    margin-left: 0;
    overflow: hidden;
    white-space: nowrap;
    opacity: 0;
    transform: translateX(-8px);
    transition:
      max-width 0.4s ease,
      margin-left 0.4s ease,
      opacity 0.3s ease,
      transform 0.4s ease;
  }

  &:hover:not(:disabled),
  &:focus-visible {
    background: var(--teal-mid);
    transform: translateY(-1px);
  }
  &:hover:not(:disabled)::after,
  &:focus-visible::after {
    max-width: 1.5em;
    margin-left: var(--space-2);
    opacity: 1;
    transform: translateX(0);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid var(--teal-deep);
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    box-shadow: none;
  }
}

/* ----- Message d'état (succès / erreur) ----- */
.form-status {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: var(--space-1) 0 0;
  font-weight: 600;
  line-height: 1.5;

  & img {
    margin-right: 0.25em;
  }
}
.form-status--success,
.form-status--error {
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-m);
}
.form-status--success {
  color: var(--teal-dark);
  background: color-mix(in srgb, var(--teal-light) 15%, transparent);
}
.form-status--error {
  color: var(--error);
  background: var(--error-bg);
}

/* ----- Champ piège anti-robots : hors écran, mais pas en display:none ----- */
.hp {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
  pointer-events: none;
}

/* ----- Petits écrans ----- */
@media (max-width: 480px) {
  .form-submit {
    justify-self: stretch;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .form-submit,
  .form-submit::after {
    transition: none;
  }
}
</style>