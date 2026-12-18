# Bibliothèque du campus – TP 01 Next.js

Projet réalisé dans le cadre du TP 01 du cours Next.js (App Router) de Nidhal Jelassi – TEK-UP, ING-4-CIM.

**Stack :** Next.js 16 · App Router · JavaScript · ESLint · Bootstrap 5.3.9 (CDN)

## Lancer le projet

Prérequis : Node.js ≥ 20.9 et npm.

```bash
git clone <URL_DU_DEPOT>
cd biblio
npm install
npm run dev        # http://localhost:3000
```

Version de production :

```bash
npm run build
npm start
```

## Structure

```
app/
  layout.js            layout racine (navbar, Bootstrap, lang="fr")
  page.js              /            Bibliothèque du campus
  books/
    layout.js          layout du catalogue (champ « Note de lecture »)
    page.js            /books       liste des livres
    not-found.js       « Livre introuvable »
    [id]/page.js       /books/:id   fiche dynamique
  servers/page.js      /servers     État du service
  accounts/page.js     /accounts    Mon compte
components/
  Navbar.js            navigation avec <Link>
  Retour.js            bouton Retour (Client Component)
data/
  books.js             3 livres (+ 1 bonus)
```

## Captures importantes

### 1. Les pages et la navigation
![Accueil](docs/captures/01-accueil.png)
![Catalogue](docs/captures/02-catalogue.png)

### 2. HTML reçu par le navigateur (rendu serveur)
![Code source de l'accueil](docs/captures/03-code-source.png)

Le titre « Bibliothèque du campus » est présent dans le HTML reçu : les pages sont des Server Components rendus côté serveur.

### 3. Fiche dynamique et page introuvable
![Fiche /books/2](docs/captures/04-fiche-books-2.png)
![Fiche /books/3 dans un nouvel onglet](docs/captures/05-fiche-books-3.png)
![/books/999](docs/captures/06-livre-introuvable.png)

### 4. `Link` vs lien HTML `<a>` (onglet Réseau, filtre « Doc »)
![Avec Link](docs/captures/07-reseau-link.png)
![Avec <a>](docs/captures/08-reseau-a.png)

| | `Link` | `<a href>` |
|---|---|---|
| Navigation | côté client | rechargement complet du document |
| Requête « Doc » | non | oui |
| Champ « Note de lecture » | conservé (« à lire ») | vidé |
| Chargé par le navigateur | données de la page uniquement | HTML, CSS, JS |

**Différence observée :** `Link` ne recharge pas le document et préserve l'état du layout `app/books/layout.js` partagé ; le lien HTML recrée toute la page, donc l'état du champ est perdu.

### 5. Rapport de build
![Rapport de build](docs/captures/09-build.png)

| Route | Symbole | Explication |
|---|---|---|
| `/books` | `○` Static | pré-rendue au build : données locales fixes |
| `/books/[id]` | `ƒ` Dynamic | rendue à la demande : l'identifiant n'est connu qu'à l'exécution (pas de `generateStaticParams`) |

Légende : `○` Static · `●` SSG (via `generateStaticParams`) · `ƒ` Dynamic.

*(Adapter ce tableau aux symboles réellement affichés sur ta capture.)*

### 6. Test en production (`npm start`)
![Production](docs/captures/10-production.png)

### 7. Bonus : quatrième livre
![Fiche du 4e livre](docs/captures/11-bonus-livre-4.png)

La même page dynamique `app/books/[id]/page.js` affiche la nouvelle fiche sans modification.

## Auteure

Maram – TEK-UP