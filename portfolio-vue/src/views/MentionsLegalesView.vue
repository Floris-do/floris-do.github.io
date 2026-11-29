<script setup>
import iconeMenu from '@/assets/icons/menu.svg'
import iconeFermer from '@/assets/icons/close.svg'

const sommaire = [
  { id: 'editeur', titre: '1. Éditeur du site' },
  { id: 'hebergement', titre: '2. Hébergement du site' },
  { id: 'propriete-intellectuelle', titre: '3. Propriété intellectuelle' },
  { id: 'responsabilite', titre: '4. Responsabilité' },
  {
    id: 'donnees-personnelles',
    titre: '5. Données personnelles et formulaire de contact',
    sousSections: [
      { id: 'donnees-collectees', titre: '5.1 Données collectées' },
      { id: 'finalite-collecte', titre: '5.2 Finalité de la collecte' },
      { id: 'base-legale', titre: '5.3 Base légale du traitement' },
      { id: 'destinataires', titre: '5.4 Destinataires des données' },
      { id: 'duree-conservation', titre: '5.5 Durée de conservation' },
      { id: 'droits-utilisateurs', titre: '5.6 Droits des utilisateurs' },
    ],
  },
  { id: 'cookies', titre: '6. Cookies' },
  { id: 'mise-a-jour', titre: '7. Mise à jour des mentions légales' },
]
</script>

<template>
  <button
    type="button"
    class="menu-btn menu-btn--open"
    aria-label="Sommaire"
    commandfor="sommaire"
    command="show-modal"
  >
    <img class="icone" :src="iconeMenu" alt="" />
    <span class="menu-btn__label" aria-hidden="true">Sommaire</span>
  </button>

  <dialog class="sidebar" id="sommaire" closedby="any" aria-label="Sommaire">
    <nav class="sidebar__nav">
      <p class="sidebar__title">Sommaire</p>
      <ul>
        <li v-for="section in sommaire" :key="section.id">
          <RouterLink :to="`#${section.id}`">{{ section.titre }}</RouterLink>
          <ul v-if="section.sousSections">
            <li v-for="sous in section.sousSections" :key="sous.id">
              <RouterLink :to="`#${sous.id}`">{{ sous.titre }}</RouterLink>
            </li>
          </ul>
        </li>
      </ul>
    </nav>

    <button
      type="button"
      class="menu-btn menu-btn--close"
      aria-label="Fermer le sommaire"
      commandfor="sommaire"
      command="close"
    >
      <img class="icone" :src="iconeFermer" alt="" />
      <span class="menu-btn__label" aria-hidden="true">Fermer</span>
    </button>
  </dialog>

  <main>
    <!-- BANDEAU DE TITRE (texte sous le titre) -->
      <div class="section-entete section-entete--empile panneau-verre">
        <h1 id="mentions-legales">Mentions légales</h1>
        <p>Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN), les présentes mentions légales précisent les informations relatives à l'édition et à l'utilisation de ce site internet.</p>
      </div>

      <div class="legal-container panneau-verre">
        <!-- ÉDITEUR DU SITE -->
        <article>
          <h2 id="editeur">1. Éditeur du site</h2>
          <p>Ce site est édité à titre non professionnel par une personne physique, qui souhaite conserver l'anonymat conformément à l'article 6, III, 2 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN).</p>
          <p>Conformément à cet article, l'éditeur a communiqué à l'hébergeur du site (voir section 2) les éléments d'identification personnelle prévus par la loi.</p>
          <p><strong>Contact :</strong> <a href="mailto:floris.doreau@gmail.com">floris.doreau@gmail.com</a></p>
        </article>

        <!-- HÉBERGEMENT -->
        <article>
          <h2 id="hebergement">2. Hébergement du site</h2>
          <p>Le site est hébergé gratuitement par :</p>

          <ul>
            <li><strong>Hébergeur :</strong> GitHub, Inc.</li>
            <li><strong>Adresse :</strong> 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</li>
            <li><strong>Site internet : </strong><a href="https://pages.github.com" target="_blank" rel="noopener noreferrer">https://pages.github.com</a></li>
          </ul>
        </article>

        <!-- PROPRIÉTÉ INTELLECTUELLE -->
        <article>
          <h2 id="propriete-intellectuelle">3. Propriété intellectuelle</h2>
          <p>L'ensemble des éléments présents sur ce site, notamment les textes, les images, les graphismes, les logos, les éléments visuels et le code source, sont protégés par les dispositions relatives à la propriété intellectuelle.</p>
          <p>Sauf mention contraire, ces éléments sont la propriété de l'éditeur du site.</p>
          <p>Toute reproduction, représentation, modification ou exploitation, totale ou partielle, de ces éléments sans autorisation préalable de leur propriétaire est interdite.</p>
        </article>

        <!-- RESPONSABILITÉ -->
        <article>
          <h2 id="responsabilite">4. Responsabilité</h2>
          <p>L'éditeur s'efforce de fournir des informations aussi précises que possible sur ce site. Toutefois, il ne saurait garantir l'exactitude, l'exhaustivité ou l'actualité de l'ensemble des informations publiées.</p>
          <p>L'éditeur ne pourra être tenu responsable des éventuelles erreurs, omissions ou indisponibilités du site.</p>
        </article>

        <!-- DONNÉES PERSONNELLES -->
        <article>
          <h2 id="donnees-personnelles">5. Données personnelles et formulaire de contact</h2>
          <section>
            <h3 id="donnees-collectees">5.1 Données collectées</h3>
            <p>Le site ne propose pas de création de compte et ne collecte pas de données personnelles lors de la simple consultation de ses pages.</p>
            <p>Toutefois, lorsqu'un visiteur utilise le formulaire de contact, les informations suivantes sont collectées :</p>

            <ul>
              <li>Nom de l'auteur du message ;</li>
              <li>Adresse e-mail ;</li>
              <li>Sujet du message ;</li>
              <li>Contenu du message.</li>
            </ul>
          </section>

          <section>
            <h3 id="finalite-collecte">5.2 Finalité de la collecte</h3>
            <p>Ces informations sont exclusivement utilisées afin de recevoir, consulter et répondre aux demandes envoyées via le formulaire de contact.</p>
            <p>Elles ne sont pas utilisées à des fins commerciales, publicitaires ou de prospection non sollicitée.</p>
          </section>

          <section>
            <h3 id="base-legale">5.3 Base légale du traitement</h3>
            <p>Le traitement repose sur le consentement du visiteur, qui envoie volontairement son message via le formulaire, ainsi que sur l'intérêt légitime de l'éditeur à pouvoir répondre aux demandes qui lui sont adressées.</p>
          </section>

          <section>
            <h3 id="destinataires">5.4 Destinataires des données</h3>
            <p>Les données transmises via le formulaire sont accessibles à l'éditeur du site et aux prestataires techniques nécessaires à leur acheminement :</p>
            <ul>
              <li><strong>EmailJS</strong> (service d'envoi de messages depuis un site web), qui transmet le message vers la messagerie de l'éditeur et conserve un historique technique des envois pendant une durée limitée ;</li>
              <li><strong>Google (Gmail)</strong>, service de messagerie de l'éditeur, qui reçoit et stocke le message.</li>
            </ul>
            <p>Ces prestataires peuvent traiter des données en dehors de l'Union européenne. Pour plus d'informations, consultez leurs politiques de confidentialité respectives.</p>
          </section>

          <section>
            <h3 id="duree-conservation">5.5 Durée de conservation</h3>
            <p>Les données sont conservées pendant la durée nécessaire au traitement de la demande, puis supprimées au plus tard 12 mois après le dernier échange, sauf obligation légale ou nécessité particulière justifiant une conservation plus longue.</p>
          </section>

          <section>
            <h3 id="droits-utilisateurs">5.6 Droits des utilisateurs</h3>
            <p>Conformément au Règlement général sur la protection des données (RGPD), chaque utilisateur dispose notamment des droits suivants :</p>

            <ul>
              <li>Droit d'accès à ses données personnelles ;</li>
              <li>Droit de rectification ;</li>
              <li>Droit à l'effacement ;</li>
              <li>Droit à la limitation du traitement ;</li>
              <li>Droit d'opposition, lorsque les conditions légales sont réunies.</li>
            </ul>

            <p>
              Pour exercer ces droits, vous pouvez contacter l'éditeur à l'adresse suivante :
              <a href="mailto:floris.doreau@gmail.com">floris.doreau@gmail.com</a>.
            </p>
            <p>
              Vous disposez également du droit d'introduire une réclamation auprès de la Commission nationale de l'informatique et des libertés (CNIL) :
              <a href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>.
            </p>
          </section>
        </article>

        <!-- COOKIES -->
        <article>
          <h2 id="cookies">6. Cookies</h2>
          <p>Le site n'utilise aucun cookie publicitaire, aucun outil de suivi statistique et aucun dispositif de profilage des visiteurs.</p>
          <p>Le site ne charge aucun script depuis un service tiers : la bibliothèque d'envoi de messages est incluse dans le site. L'hébergeur GitHub peut enregistrer des journaux techniques de connexion, dont l'adresse IP du visiteur, conformément à sa propre politique de confidentialité. Lors de l'envoi d'un message, les données du formulaire sont transmises au service EmailJS (voir section 5.4).</p>
          <p>Lors de l'envoi d'un message via le formulaire de contact, le service EmailJS (emailjs.com) peut déposer un cookie tiers nommé « __zlcmid » sur votre navigateur. Ce cookie contient un identifiant de visiteur et est déposé par EmailJS, et non par ce site : je n'y ai pas accès et je ne l'utilise pas. Vous pouvez le supprimer ou bloquer les cookies tiers depuis les paramètres de votre navigateur.</p>
          <p>Si d'autres services tiers nécessitant des cookies ou autres traceurs sont ajoutés ultérieurement, cette politique sera mise à jour.</p>
        </article>

        <!-- MISE À JOUR -->
        <article>
          <h2 id="mise-a-jour">7. Mise à jour des mentions légales</h2>
          <p>Les présentes mentions légales peuvent être modifiées à tout moment afin de tenir compte des évolutions du site ou de la réglementation.</p>
          <p><strong>Dernière mise à jour :</strong> 29 novembre 2026</p>
        </article>
      </div>
  </main>
</template>

<style scoped>

main {
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

/* Panneau du texte (le fond en verre vient de .panneau-verre) */
.legal-container {
  padding: var(--panel-padding-lg);
}

/* Le premier titre touche le haut du panneau (pas de marge en plus) */
.legal-container article:first-child h2 {
  margin-top: 0;
}

h2 {
  text-decoration: underline;
  margin-top: var(--space-5);
  margin-bottom: var(--space-2);
}
h3 {
  margin-top: var(--space-3);
  margin-bottom: var(--space-1);
}

a {
  text-decoration: underline;
}

ul {
  margin-left: var(--space-5);
}

/* ----------------------------------------------------------
    MENU LATÉRAL + ONGLET
---------------------------------------------------------- */
/* Panneau : un <dialog> ouvert avec command="show-modal" */
dialog.sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  width: var(--menu-w);
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: visible; /* l'onglet de fermeture dépasse du panneau */
  color: inherit;
  background: none;

  /* état fermé : le panneau attend à gauche de l'écran */
  transform: translateX(-100%);
  transition:
    transform 0.45s cubic-bezier(0.4, 0, 0.2, 1),
    overlay 0.45s allow-discrete,
    display 0.45s allow-discrete;

  /* l'ombre suit la forme complète (panneau + onglet + coins) */
  filter: drop-shadow(var(--shadow-float));

  &[open] {
    transform: translateX(0);
  }
}
@starting-style {
  dialog.sidebar[open] {
    transform: translateX(-100%);
  }
}

/* voile derrière le panneau */
dialog.sidebar::backdrop {
  background: color-mix(in srgb, var(--teal-deep) 25%, transparent);
  opacity: 0;
  transition:
    opacity 0.45s ease,
    overlay 0.45s allow-discrete,
    display 0.45s allow-discrete;
}
dialog.sidebar[open]::backdrop {
  opacity: 1;
}
@starting-style {
  dialog.sidebar[open]::backdrop {
    opacity: 0;
  }
}

.sidebar__title {
  margin-bottom: var(--space-4);
  font-size: var(--text-size-l);
  font-weight: 700;
}

.sidebar__nav {
  height: 100%;
  padding: 10vh var(--space-5) var(--space-5);
  overflow-y: auto;

  color: var(--teal-deep);
  background: var(--mint);

  & ul {
    margin: 0;
    padding: 0;
    list-style: none;

    & ul {
      margin: var(--space-1) 0 var(--space-1) var(--space-4);
      font-size: 0.95em;
    }
  }

  & a {
    font-family: var(--font-text);
    display: block;
    padding: var(--space-2) var(--space-3);
    color: inherit;
    text-decoration: none;
    border-radius: var(--radius-m);
    transition: background 0.2s ease;

    &:hover {
      background: color-mix(in srgb, var(--teal-deep) 10%, transparent);
    }
    &:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: -2px;
    }
  }
}

/* ----- Onglets ----- */
/* ouverture : collé au bord gauche de l'écran */
.menu-btn--open {
  position: fixed;
  top: var(--space-5);
  left: 0;
  z-index: 90;
  filter: drop-shadow(var(--shadow-float));
}
/* fermeture : collé au bord droit du panneau */
.menu-btn--close {
  position: absolute;
  top: var(--space-5);
  left: 100%;
}

.menu-btn {
  display: flex;
  align-items: center;
  height: var(--tab-h);
  padding: 0 var(--space-5) 0 var(--space-4);

  font: inherit;
  color: var(--teal-deep);
  cursor: pointer;

  background: var(--mint);
  border: 0;
  border-radius: 0 var(--radius-pill) var(--radius-pill) 0;

  & img {
    width: var(--text-size-l);
    height: var(--text-size-l);
  }
}

/* coins inversés */
.menu-btn::before,
.menu-btn::after {
  content: "";
  position: absolute;
  left: -1px;
  width: calc(var(--tab-r) + 1px);
  height: calc(var(--tab-r) + 1px);
  pointer-events: none;
}
.menu-btn::before {
  bottom: calc(100% - 1px);
  background: radial-gradient(
    circle at 100% 0,
    transparent var(--tab-r),
    var(--mint) calc(var(--tab-r) + 0.5px)
  );
}
.menu-btn::after {
  top: calc(100% - 1px);
  background: radial-gradient(
    circle at 100% 100%,
    transparent var(--tab-r),
    var(--mint) calc(var(--tab-r) + 0.5px)
  );
}

/* texte qui apparaît au survol */
.menu-btn__label {
  font-family: var(--font-text);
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
.menu-btn:hover .menu-btn__label,
.menu-btn:focus-visible .menu-btn__label {
  max-width: 10em;
  margin-left: var(--space-2);
  opacity: 1;
  transform: translateX(0);
}

.menu-btn:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
</style>