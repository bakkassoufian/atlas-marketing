# Atlas Marketing — Site vitrine

Site vitrine moderne pour une agence marocaine fictive de marketing digital, développé en **HTML5**, **CSS3** et **JavaScript vanilla** (sans framework, sans build). Prêt à déployer sur **GitHub Pages**.

## Aperçu

- Design moderne avec identité marocaine (terracotta, bleu majorelle, or)
- Entièrement responsive (mobile, tablette, desktop)
- Mode sombre / clair avec préférence sauvegardée
- Animations au scroll (IntersectionObserver)
- Menu mobile, scrollspy, barre de progression
- Carrousel de témoignages avec autoplay
- Filtres de portfolio dynamiques
- Formulaire de contact avec validation côté client
- Newsletter, bouton WhatsApp, retour en haut
- SEO optimisé (meta tags, Open Graph, JSON-LD, sitemap, robots.txt)
- Accessible (navigation clavier, ARIA, `prefers-reduced-motion`)

## Structure

```
.
├── index.html              # Page d'accueil
├── 404.html                # Page d'erreur
├── robots.txt              # Instructions pour les crawlers
├── sitemap.xml             # Plan du site
├── .nojekyll               # Désactive Jekyll sur GitHub Pages
└── assets/
    ├── css/
    │   └── style.css       # Feuille de styles
    └── js/
        └── main.js         # Script principal
```

## Installation locale

Aucune dépendance, aucun build : ouvrez simplement `index.html` dans votre navigateur.

Pour un rendu plus proche de la production (et éviter les soucis CORS), lancez un petit serveur local :

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .
```

Puis ouvrez http://localhost:8000.

## Déploiement sur GitHub Pages

1. Créez un dépôt GitHub (ex. `atlas-marketing`).
2. Poussez le contenu de ce dossier à la racine du dépôt :

   ```bash
   git init
   git add .
   git commit -m "Initial commit: site vitrine Atlas Marketing"
   git branch -M main
   git remote add origin https://github.com/VOTRE-PSEUDO/atlas-marketing.git
   git push -u origin main
   ```

3. Dans GitHub : **Settings → Pages**
   - Source : `Deploy from a branch`
   - Branch : `main` / `/ (root)`
   - Cliquez sur **Save**

4. Votre site sera disponible sous quelques minutes à :
   `https://VOTRE-PSEUDO.github.io/atlas-marketing/`

> Le fichier `.nojekyll` (présent à la racine) empêche GitHub Pages de traiter le site avec Jekyll.

### Domaine personnalisé (facultatif)

1. Ajoutez un fichier `CNAME` à la racine contenant votre domaine (ex. `atlasmarketing.ma`).
2. Configurez les enregistrements DNS de votre domaine pour pointer vers GitHub Pages.
3. Activez HTTPS dans **Settings → Pages**.

## Personnalisation

### Couleurs

Modifiez les variables CSS en haut de `assets/css/style.css` :

```css
:root {
  --c-primary: #d96b3c;    /* Terracotta */
  --c-secondary: #0b2a4a;  /* Bleu majorelle */
  --c-accent: #e4b363;     /* Or */
}
```

### Contenu

Toutes les textes sont directement éditables dans `index.html`.  
Les sections principales sont commentées (`<!-- Hero -->`, `<!-- Services -->`, etc.).

### Formulaire de contact

Le formulaire simule l'envoi côté client. Pour un vrai envoi, branchez un service :

- [Formspree](https://formspree.io) (gratuit jusqu'à 50 envois/mois)
- [Netlify Forms](https://www.netlify.com/products/forms/)
- [EmailJS](https://www.emailjs.com)

Dans `assets/js/main.js`, remplacez le `setTimeout` de simulation par un `fetch` vers l'endpoint choisi.

Exemple avec Formspree :

```js
fetch('https://formspree.io/f/VOTRE_ID', {
  method: 'POST',
  headers: { 'Accept': 'application/json' },
  body: new FormData(form),
})
  .then(res => res.ok ? afficherSucces() : afficherErreur())
  .catch(afficherErreur);
```

### Mettre à jour sitemap & robots

Remplacez `https://votredomaine.github.io/` par votre vraie URL dans `sitemap.xml` et `robots.txt`.

## Compatibilité navigateurs

- Chrome / Edge (dernières versions)
- Firefox (dernières versions)
- Safari 14+
- Mobile : iOS Safari, Chrome Android

## Licence

Ce site est fourni à titre d'exemple. Libre à vous de l'adapter à vos besoins.
