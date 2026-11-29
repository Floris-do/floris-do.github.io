import { reactive, ref, watch } from 'vue'
import emailjs from '@emailjs/browser'
import { validateurs } from '@/utils/validateurs'
import { PUBLIC_KEY, SERVICE_ID, TEMPLATE_ID, DELAI_MIN_MS, ATTENTE_MS } from '@/config/emailjs'

export function useFormulaireContact() {
  const champs = reactive({ author: '', reply_to: '', subject: '', message: '' })
  const erreurs = reactive({ author: '', reply_to: '', subject: '', message: '' })
  const piege = ref('') // champ "honeypot", invisible pour humains, visible pour robots
  const statut = ref({ texte: '', type: '' })
  const envoiEnCours = ref(false)

  // Anti-spam : moment d'ouverture de la page et date du dernier envoi
  const ouvertLe = Date.now()
  let dernierEnvoi = 0

  // Valide un champ et renvoie true s'il est correct
  function valider(nom) {
    erreurs[nom] = validateurs[nom](champs[nom].trim())
    return erreurs[nom] === ''
  }

  // Valide tous les champs et renvoie le nom du premier invalide (ou null)
  function validerTout() {
    let premierInvalide = null
    for (const nom of Object.keys(validateurs)) {
      if (!valider(nom) && !premierInvalide) {
        premierInvalide = nom
      }
    }
    return premierInvalide
  }

  // Une fois une erreur affichée, on revalide en direct pendant la saisie
  for (const nom of Object.keys(validateurs)) {
    watch(
      () => champs[nom],
      () => {
        if (erreurs[nom]) valider(nom)
      },
    )
  }

  function afficher(texte, type) {
    statut.value = { texte, type }
  }

  function reinitialiser() {
    for (const nom of Object.keys(champs)) {
      champs[nom] = ''
      erreurs[nom] = ''
    }
    piege.value = ''
  }

  async function envoyer() {
    afficher('', '')

    // Protection honeypot : un robot a rempli le champ caché
    if (piege.value !== '') {
      afficher('Merci, votre message a bien été envoyé.', 'success')
      reinitialiser()
      return
    }

    // Validation des champs
    const premierInvalide = validerTout()
    if (premierInvalide) {
      afficher('Merci de corriger les champs signalés.', 'error')
      document.getElementById(premierInvalide)?.focus()
      return
    }

    // Délai minimum de remplissage
    if (Date.now() - ouvertLe < DELAI_MIN_MS) {
      afficher("Veuillez patienter quelques secondes avant d'envoyer.", 'error')
      return
    }

    // Délai entre deux envois
    const ecoule = Date.now() - dernierEnvoi
    if (dernierEnvoi && ecoule < ATTENTE_MS) {
      const secondes = Math.ceil((ATTENTE_MS - ecoule) / 1000)
      afficher(`Veuillez patienter ${secondes} s avant un nouvel envoi.`, 'error')
      return
    }

    envoiEnCours.value = true
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          author: champs.author.trim(),
          reply_to: champs.reply_to.trim(),
          subject: champs.subject.trim(),
          message: champs.message.trim(),
        },
        { publicKey: PUBLIC_KEY },
      )
      dernierEnvoi = Date.now()
      afficher('Merci, votre message a bien été envoyé. Je vous répondrai dès que possible.', 'success')
      reinitialiser()
    } catch (erreur) {
      if (erreur?.status === 429) {
        afficher('Trop de demandes en peu de temps. Réessayez dans quelques minutes.', 'error')
      } else {
        afficher("L'envoi a échoué. Réessayez plus tard ou écrivez-moi directement par e-mail.", 'error')
      }
      console.error('EmailJS : ', erreur)
    } finally {
      envoiEnCours.value = false
    }
  }

  return { champs, erreurs, piege, statut, envoiEnCours, valider, envoyer }
}