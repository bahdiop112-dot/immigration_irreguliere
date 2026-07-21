/**
 * validation.js — Formulaire de contact
 * Projet : Immigration Irrégulière au Sénégal
 * Auteur : Khadim SECK — Formateur & Développeur FullStack
 *
 * Fonctionnalités :
 *  - Validation en temps réel (blur + input)
 *  - Validation complète à la soumission
 *  - Compteur de caractères
 *  - Feedback visuel (valid / invalid)
 *  - Messages d'erreur accessibles (aria-live)
 */

"use strict";

/* =====================================================
   UTILITAIRES
   ===================================================== */

/**
 * Affiche une erreur sur un champ
 * @param {HTMLElement} field   - L'élément input/select/textarea
 * @param {string}      message - Le message d'erreur
 */
function showError(field, message) {
  const errorEl = document.getElementById(field.id + "-error");
  field.classList.remove("valid");
  field.classList.add("invalid");
  field.setAttribute("aria-invalid", "true");
  if (errorEl) errorEl.textContent = message;
}

/**
 * Marque un champ comme valide
 * @param {HTMLElement} field
 */
function showValid(field) {
  const errorEl = document.getElementById(field.id + "-error");
  field.classList.remove("invalid");
  field.classList.add("valid");
  field.setAttribute("aria-invalid", "false");
  if (errorEl) errorEl.textContent = "";
}

/**
 * Réinitialise l'état visuel d'un champ
 * @param {HTMLElement} field
 */
function resetField(field) {
  field.classList.remove("valid", "invalid");
  field.removeAttribute("aria-invalid");
  const errorEl = document.getElementById(field.id + "-error");
  if (errorEl) errorEl.textContent = "";
}

/* =====================================================
   RÈGLES DE VALIDATION
   ===================================================== */

/**
 * Valide le champ « nom »
 * Retourne true si valide
 */
function validateNom(field) {
  const val = field.value.trim();
  if (val === "") {
    showError(field, "Le nom complet est obligatoire.");
    return false;
  }
  if (val.length < 3) {
    showError(field, "Le nom doit contenir au moins 3 caractères.");
    return false;
  }
  if (val.length > 80) {
    showError(field, "Le nom ne doit pas dépasser 80 caractères.");
    return false;
  }
  // Lettres, espaces, tirets, apostrophes uniquement
  if (!/^[A-Za-zÀ-ÿ\s'\-]+$/.test(val)) {
    showError(field, "Le nom ne doit contenir que des lettres, espaces, tirets ou apostrophes.");
    return false;
  }
  showValid(field);
  return true;
}

/**
 * Valide le champ « email »
 */
function validateEmail(field) {
  const val = field.value.trim();
  if (val === "") {
    showError(field, "L'adresse e-mail est obligatoire.");
    return false;
  }
  // Expression régulière simple et efficace pour un email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(val)) {
    showError(field, "Veuillez entrer une adresse e-mail valide (ex. : khadim@exemple.sn).");
    return false;
  }
  showValid(field);
  return true;
}

/**
 * Valide le champ « téléphone » (optionnel)
 */
function validateTelephone(field) {
  const val = field.value.trim();
  // Optionnel : si vide, c'est OK
  if (val === "") {
    showValid(field);
    return true;
  }
  // Format international ou local : +221 77 123 45 67 / 77 123 45 67
  const telRegex = /^(\+?[\d\s\-().]{8,20})$/;
  if (!telRegex.test(val)) {
    showError(field, "Format invalide. Exemple : +221 77 123 45 67");
    return false;
  }
  showValid(field);
  return true;
}

/**
 * Valide le champ « sujet »
 */
function validateSujet(field) {
  if (field.value === "" || field.value === null) {
    showError(field, "Veuillez choisir un sujet dans la liste.");
    return false;
  }
  showValid(field);
  return true;
}

/**
 * Valide le champ « message »
 */
function validateMessage(field) {
  const val = field.value.trim();
  if (val === "") {
    showError(field, "Le message est obligatoire.");
    return false;
  }
  if (val.length < 20) {
    showError(field, `Le message doit contenir au moins 20 caractères (actuellement : ${val.length}).`);
    return false;
  }
  if (val.length > 2000) {
    showError(field, "Le message ne doit pas dépasser 2000 caractères.");
    return false;
  }
  showValid(field);
  return true;
}

/**
 * Valide la case à cocher « consentement »
 */
function validateConsentement(field) {
  if (!field.checked) {
    showError(field, "Vous devez accepter la politique de confidentialité pour continuer.");
    return false;
  }
  showValid(field);
  return true;
}

/* =====================================================
   INITIALISATION — DOMContentLoaded
   ===================================================== */
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contact-form");
  if (!form) return; // Sécurité : on n'est peut-être pas sur la page contact

  // Récupération des champs
  const champNom          = document.getElementById("nom");
  const champEmail        = document.getElementById("email");
  const champTelephone    = document.getElementById("telephone");
  const champSujet        = document.getElementById("sujet");
  const champMessage      = document.getElementById("message");
  const champConsentement = document.getElementById("consentement");
  const compteurChars     = document.getElementById("char-counter");
  const alertSuccess      = document.getElementById("form-success");
  const alertErrorGlobal  = document.getElementById("form-error-global");

  /* ----- COMPTEUR DE CARACTÈRES (message) ----- */
  if (champMessage && compteurChars) {
    champMessage.addEventListener("input", function () {
      const count = champMessage.value.length;
      compteurChars.textContent = count;
      // Couleur selon la progression
      if (count < 20) {
        compteurChars.style.color = "#CE1126"; // rouge
      } else if (count > 1800) {
        compteurChars.style.color = "#e87722"; // orange
      } else {
        compteurChars.style.color = "#006B3F"; // vert
      }
    });
  }

  /* ----- VALIDATION EN TEMPS RÉEL (blur) ----- */
  if (champNom)          champNom.addEventListener("blur",  () => validateNom(champNom));
  if (champEmail)        champEmail.addEventListener("blur", () => validateEmail(champEmail));
  if (champTelephone)    champTelephone.addEventListener("blur", () => validateTelephone(champTelephone));
  if (champSujet)        champSujet.addEventListener("change", () => validateSujet(champSujet));
  if (champMessage)      champMessage.addEventListener("blur", () => validateMessage(champMessage));
  if (champConsentement) champConsentement.addEventListener("change", () => validateConsentement(champConsentement));

  /* ----- VALIDATION INPUT EN DIRECT (pour retirer l'erreur dès correction) ----- */
  if (champNom)       champNom.addEventListener("input",   () => { if (champNom.classList.contains("invalid")) validateNom(champNom); });
  if (champEmail)     champEmail.addEventListener("input",  () => { if (champEmail.classList.contains("invalid")) validateEmail(champEmail); });
  if (champMessage)   champMessage.addEventListener("input",() => { if (champMessage.classList.contains("invalid")) validateMessage(champMessage); });

  /* ----- SOUMISSION DU FORMULAIRE ----- */
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Empêche l'envoi réel (pas de serveur dans ce projet)

    // Cacher les alertes précédentes
    alertSuccess.hidden      = true;
    alertErrorGlobal.hidden  = true;

    // Lancer toutes les validations
    const ok = [
      validateNom(champNom),
      validateEmail(champEmail),
      validateTelephone(champTelephone),
      validateSujet(champSujet),
      validateMessage(champMessage),
      validateConsentement(champConsentement),
    ];

    const formValide = ok.every(Boolean);

    if (formValide) {
      // ✅ SUCCÈS : simuler l'envoi
      afficherSucces();
    } else {
      // ❌ ERREUR : afficher le message global et focus sur le premier champ invalide
      alertErrorGlobal.hidden = false;
      alertErrorGlobal.scrollIntoView({ behavior: "smooth", block: "center" });

      // Focus sur le premier champ invalide (accessibilité)
      const premierInvalide = form.querySelector(".invalid");
      if (premierInvalide) premierInvalide.focus();
    }
  });

  /**
   * Affiche le message de succès et réinitialise le formulaire
   */
  function afficherSucces() {
    // Afficher le message
    alertSuccess.hidden = false;
    alertSuccess.scrollIntoView({ behavior: "smooth", block: "center" });

    // Réinitialiser tous les champs
    form.reset();
    [champNom, champEmail, champTelephone, champSujet, champMessage, champConsentement]
      .forEach(resetField);

    // Remettre le compteur à zéro
    if (compteurChars) {
      compteurChars.textContent = "0";
      compteurChars.style.color = "#CE1126";
    }

    // Masquer le message de succès après 6 secondes
    setTimeout(() => {
      alertSuccess.hidden = true;
    }, 6000);
  }

}); // fin DOMContentLoaded
