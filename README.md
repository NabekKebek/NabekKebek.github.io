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
