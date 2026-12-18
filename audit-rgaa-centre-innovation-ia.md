# Audit RGAA — Centre d’innovation et d’industrialisation IA

## Synthèse

- **Page auditée :** https://infotel.com/centre-innivation-and-industrialisation-ia/
- **Date de l’observation :** 6 novembre 2026
- **Périmètre :** une page, observée dans un navigateur à une fenêtre de 471 × 689 px. La fenêtre de consentement aux cookies était affichée à l’ouverture.
- **Conclusion :** plusieurs écarts sont directement observables dans le DOM et l’arbre d’accessibilité. Cette revue ciblée ne constitue pas un audit complet des 106 critères RGAA et ne permet pas de calculer un taux de conformité.

La page contient notamment onze titres de niveau 1, aucun titre de niveau 2, pas de région principale `<main>`, aucun lien d’évitement repéré vers le contenu, et un formulaire de recherche dont le champ et les boutons ne possèdent pas de nom accessible. Le pied de page affiche par ailleurs « ACCESSIBILITÉ : NON CONFORME » et renvoie vers la déclaration d’accessibilité du site.

## Non-conformités observées et corrections

| ID | Priorité | Critère(s) RGAA concerné(s) | Constat et impact | Remédiation proposée |
|---|---|---|---|---|
| A1 | Haute | 9.1.1 — Structuration par les titres | Onze éléments de la page sont balisés en `<h1>`, dont les titres de sections. Aucun `<h2>` n’est présent et plusieurs sous-sections sont en `<h3>`. La hiérarchie ne reflète donc pas la structure du contenu et rend la navigation par titres confuse. | Conserver un seul `<h1>` pour le titre principal de la page. Passer les titres des grandes sections en `<h2>` et les sous-sections en `<h3>`. Ne choisir le niveau d’un titre qu’en fonction de son imbrication, pas de son apparence ; gérer la présentation avec CSS. |
| A2 | Haute | 9.2.1 — Cohérence de la structure du document ; 12.6.1 — Repérage des zones de regroupement | Le contenu principal est rendu dans un `<article>`, mais aucune région `<main>` ou `role="main"` n’a été repérée. Aucun lien d’évitement vers le contenu principal n’a été repéré non plus. Les personnes naviguant au clavier ou par régions ne peuvent pas accéder directement au contenu. | Encadrer le contenu principal dans `<main id="contenu">`. Ajouter tout en haut de la page un lien « Aller au contenu principal » ciblant `#contenu`, visible à la prise de focus clavier. Vérifier qu’il est le premier lien pertinent et que sa cible reçoit le focus ou est atteignable sans détour. |
| A3 | Haute | 11.1.1 — Étiquette de champ ; 11.9.1 — Intitulé de bouton | Le formulaire de recherche contient un champ `type="search"` avec le seul placeholder « Entrez votre recherche » : aucun `<label>`, `aria-label` ou `aria-labelledby` n’est associé. Le bouton de soumission et le bouton de fermeture contiennent chacun une image sans texte alternatif et n’ont ni intitulé accessible ni `aria-label`. Les commandes ne sont donc pas suffisamment identifiables pour les technologies d’assistance. | Ajouter une étiquette visible associée au champ, par exemple `<label for="live-search">Rechercher sur le site</label>`. Donner au bouton de soumission un nom tel que « Lancer la recherche » et au bouton de fermeture « Fermer la recherche » (texte visible ou `aria-label`). Marquer leurs images comme décoratives avec `alt=""`. |
| A4 | Moyenne | 1.2.1 — Image de décoration | Les six liens de contenu observés incluent une image dont le texte alternatif est « Flèche », en plus du texte du lien. L’information est redondante et peut entraîner une annonce inutile (« Découvrir… Flèche »). | Pour les flèches purement décoratives, utiliser `alt=""` (ou les intégrer comme arrière-plan CSS). Vérifier que le texte visible du lien, à lui seul, décrit sa destination ou son action. |

### Exemple de structure cible

```html
<a class="skip-link" href="#contenu">Aller au contenu principal</a>

<header>…</header>
<nav aria-label="Menu principal">…</nav>

<main id="contenu">
  <article>
    <h1>Centre d’innovation et d’industrialisation IA</h1>
    <section>
      <h2>Expérimenter aujourd’hui les usages de demain</h2>
      …
    </section>
    <section>
      <h2>Les principaux sujets explorés</h2>
      <h3>Les travaux portent notamment sur</h3>
      …
    </section>
  </article>
</main>

<footer>…</footer>
```

Le code ci-dessus illustre les corrections à appliquer ; il ne remplace pas l’intégration réelle dans le gabarit du site.

## Contrôles complémentaires à effectuer avant validation

Ces points n’ont pas été déclarés non conformes dans cette revue, faute de mesures ou de tests suffisants :

1. **Contrastes** — Mesurer les textes, liens, composants et états de focus sur les fonds réellement affichés, y compris le bandeau de consentement. Respecter les seuils RGAA applicables (notamment 4,5:1 pour le texte courant, sous réserve des exceptions prévues).
2. **Clavier et focus** — Parcourir toute la page avec Tab, Maj+Tab, Entrée et Espace ; vérifier l’ordre, la visibilité du focus, l’accès au menu de recherche et l’absence de piège clavier.
3. **Consentement aux cookies** — Tester le dialogue avec clavier et lecteur d’écran : nom et rôle, annonce à l’ouverture, confinement/restauration du focus, fermeture, choix de refus/paramétrage et absence de masquage du contenu sans alternative.
4. **Responsive et zoom** — Vérifier à 200 % et 400 % de zoom, ainsi qu’en largeur mobile, l’absence de perte d’information ou de défilement horizontal injustifié.
5. **Images et médias** — Examiner les images de fond et les contenus graphiques non représentés comme `<img>` pour confirmer qu’aucune information utile ne manque d’alternative.
6. **Lecteurs d’écran** — Refaire les parcours clés avec au moins un lecteur d’écran desktop et un mobile ; contrôler l’annonce des titres, régions, liens, commandes et changements d’état.
7. **Composants tiers** — Auditer séparément la barre OneTap et le gestionnaire de consentement Axeptio, puis vérifier leur intégration et leur cohérence avec le parcours clavier de la page.
8. **Site et gabarit** — Vérifier les éléments communs (navigation, pied de page, recherche, déclaration d’accessibilité) sur les autres types de pages du site ; les constats de cette page ne prouvent pas à eux seuls leur comportement partout.

## Ordre de mise en œuvre conseillé

1. Corriger la hiérarchie des titres (A1) et fournir une région principale ainsi qu’un lien d’évitement (A2).
2. Rendre le formulaire de recherche entièrement nommable et opérable au clavier (A3).
3. Supprimer les annonces redondantes des flèches décoratives (A4).
4. Exécuter les contrôles complémentaires, consigner les résultats et refaire une vérification RGAA complète avant de modifier la déclaration de conformité.

## Méthode et limites

Revue manuelle d’une seule page à partir du rendu navigateur, de l’arbre d’accessibilité et de quelques propriétés DOM. Aucun accès au code source du site, aucune analyse automatisée complète et aucun test avec lecteur d’écran n’ont été réalisés. Le bandeau cookies était présent pendant l’observation. Les résultats décrivent donc les écarts confirmés dans cet état de la page ; ils ne constituent ni une déclaration de conformité ni un relevé exhaustif de tous les critères RGAA.
