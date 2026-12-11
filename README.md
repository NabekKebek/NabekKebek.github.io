# Nabek Site Web — Version 16 (v16 - Découpage)

## 📁 Structure des fichiers (Nouveau !)

Le site est maintenant découpé en trois fichiers pour être beaucoup plus facile à modifier :

| Fichier | Rôle |
|---|---|
| `index.html` | La structure du site (le contenu, les textes, les onglets). Ne contient plus de CSS ni de JavaScript. |
| `style.css` | Tout le design (couleurs, marges, polices, mode sombre). |
| `app.js` | Toute la logique (changement d'onglet, choix de la langue, mode sombre). |
| `robots.txt` | Instructions pour les robots d'indexation. |
| `sitemap.xml` | Plan du site pour Google. |

## 🔧 À configurer avant publication

**Formspree (Formulaires de contact) :**
1. Crée un compte gratuit sur https://formspree.io/
2. Remplace `TON_ID_FORMSPREE` par ton vrai ID dans `index.html` (cherche `action="https://formspree.io/f/..."`).

**Google Analytics :**
1. Crée un compte sur https://analytics.google.com/
2. Remplace `TON_ID_GA` par ton vrai ID dans `index.html` (cherche `G-` dans le code).

## 🎨 Comment changer les couleurs du site

Toutes les couleurs sont centralisées au début du fichier `style.css`. Cherche le bloc `:root { ... }`.

Pour changer la couleur principale (le vert), modifie `--accent` :
```css
:root {
  --accent: #2d6a4f; /* Vert principal */
}
Attention : si tu changes cette couleur, il faut aussi changer --accent-hover (la couleur au survol) et --accent-light (la couleur de fond claire) pour que tout reste harmonieux. Il y a aussi un bloc body.dark { ... } juste en dessous pour le mode sombre.

➕ Comment ajouter un nouvel onglet
Pour ajouter un onglet, il faut faire deux choses dans index.html :

1. Ajouter le bouton dans le menu (la barre de navigation) :
Cherche <div class="nav-tabs"> et ajoute un bouton à la suite des autres :

html
<button class="tab-btn" onclick="showTab('mon-nouvel-onglet')">
  <svg viewBox="0 0 24 24"><path d="..."/></svg> <!-- Optionnel : une icône -->
  <span class="fr-content">Mon Onglet</span><span class="en-content">My Tab</span>
</button>
2. Ajouter le contenu de l'onglet (tout en bas, avec les autres) :

html
<div class="tab-panel" id="mon-nouvel-onglet">
  <div class="container">
    <div class="hero">
      <h1 class="fr-content">Titre de mon onglet</h1>
      <h1 class="en-content">My tab title</h1>
      <div class="hero-accent"></div>
    </div>
    <div class="card">
      <div class="card-text fr-content">Mon texte en français.</div>
      <div class="card-text en-content">My text in English.</div>
    </div>
  </div>
</div>
Note : l'id du contenu doit être exactement le même que le nom dans showTab('...') du bouton.

📤 Comment publier sur GitHub
Va sur https://github.com/NabekKebek/NabekKebek.github.io

Clique sur "Add file" → "Upload files".

Glisse les fichiers modifiés (index.html, style.css, app.js).

Commit : "Mise à jour du site".

Attends 2-3 minutes, puis visite https://nabekkebek.github.io

📊 Caractéristiques du site
Bilingue FR/EN avec popup de choix de langue.

17 onglets (dont le nouvel onglet Vidéo).

Mode sombre/clair manuel.

Favicon "N" vert en base64.

Sans subventions, données en CAD, philosophie Wampum.

Code propre : HTML, CSS et JS séparés pour une maintenance facile.

✅ Corrections appliquées (depuis v12)
❌ Témoignages fictifs supprimés.

❌ Calendrier vidé.

✅ IDs Formspree et Google Analytics remplacés par des placeholders.

✅ JavaScript mort supprimé.

✅ Découpage du fichier monolithique en 3 fichiers distincts.

text

### Ce qu'il faut faire maintenant

1. Sur GitHub, allez sur votre fichier **`README.md`**.
2. Cliquez sur l'icône en forme de **crayon** (Edit this file) en haut à droite du fichier.
3. Effacez tout l'ancien contenu.
4. Collez le nouveau contenu ci-dessus.
5. En bas de la page, cliquez sur le bouton vert **« Commit changes... »**.

Dites-moi quand c'est fait, et nous aurons officiellement terminé le découpage et la documentation de votre site !
