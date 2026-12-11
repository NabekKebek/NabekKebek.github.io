Nabek Site Web — Version 16 (v16 - Découpage)

Structure des fichiers :

index.html : La structure du site (le contenu, les textes, les onglets).

style.css : Tout le design (couleurs, marges, polices, mode sombre).

app.js : Toute la logique (changement d'onglet, choix de la langue, mode sombre).

robots.txt : Instructions pour les robots d'indexation.

sitemap.xml : Plan du site pour Google.

À configurer avant publication :

Formspree : Crée un compte sur https://formspree.io/ et remplace TON_ID_FORMSPREE dans index.html.

Google Analytics : Crée un compte sur https://analytics.google.com/ et remplace TON_ID_GA dans index.html.

Comment changer les couleurs :
Ouvre style.css et cherche le bloc :root { ... }. Modifie --accent pour changer la couleur principale. Pense aussi à modifier --accent-hover et --accent-light, ainsi que le bloc body.dark pour le mode sombre.

Comment ajouter un onglet :

Dans index.html, cherche la barre de navigation et ajoute un bouton.

Tout en bas du fichier, ajoute le contenu de l'onglet avec le même identifiant.

L'identifiant doit être exactement le même que celui utilisé dans le bouton.

Comment publier sur GitHub :
Va sur github.com/NabekKebek/NabekKebek.github.io, clique sur "Add file" puis "Upload files", glisse tes fichiers, et clique sur "Commit changes". Attends 2 minutes et visite le site.

Caractéristiques du site :

Bilingue FR/EN avec popup de choix de langue.

17 onglets (dont le nouvel onglet Vidéo).

Mode sombre/clair manuel.

Favicon "N" vert en base64.

Sans subventions, données en CAD, philosophie Wampum.

Code propre : HTML, CSS et JS séparés pour une maintenance facile.

Corrections appliquées :

Témoignages fictifs supprimés.

Calendrier vidé.

IDs Formspree et Google Analytics remplacés par des placeholders.

JavaScript mort supprimé.

Découpage du fichier monolithique en 3 fichiers distincts.

