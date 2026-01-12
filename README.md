# BikeShop - E-commerce Angular Application

## Description

BikeShop est une application e-commerce développée avec Angular 18 pour la vente de vélos. L'application permet de parcourir un catalogue de vélos, consulter les détails de chaque vélo et gérer un panier d'achat.

## Fonctionnalités

### ✅ Catalogue de vélos
- Affichage d'une grille de vélos avec leurs informations principales
- Chaque vélo possède :
  - Un nom
  - Une catégorie (Mountain, City, Road, Electric, Gravel, BMX)
  - Une description
  - Un prix
  - Une réduction optionnelle

### ✅ Panier d'achat
- Ajout de vélos au panier depuis le catalogue ou la page de détails
- Affichage du nombre d'articles dans le panier (badge sur le header)
- Page panier avec :
  - Liste des articles ajoutés
  - Quantité de chaque article
  - Prix avec réductions appliquées
  - Total du panier
  - Possibilité de supprimer des articles
  - Possibilité de vider le panier

### ✅ Page de détails
- Affichage détaillé d'un vélo sélectionné
- Bouton pour ajouter au panier
- Navigation de retour vers le catalogue

### ✅ Navigation
- Header avec logo et navigation
- Liens vers le catalogue et le panier
- Badge dynamique affichant le nombre d'articles dans le panier

## Architecture

### Structure des fichiers

```
src/app/
├── cart/                          # Composant panier
│   ├── cart.component.ts
│   ├── cart.component.html
│   └── cart.component.css
├── header/                        # Composant header/navigation
│   ├── header.component.ts
│   ├── header.component.html
│   └── header.component.css
├── products-list/                 # Composant liste des vélos
│   ├── products-list.component.ts
│   ├── products-list.component.html
│   └── products-list.component.css
├── product/                       # Composant détails d'un vélo
│   ├── product.component.ts
│   ├── product.component.html
│   └── product.component.css
├── product.ts                     # Modèle Product (Bike)
├── product.service.ts             # Service pour charger les vélos
├── cart.service.ts                # Service pour gérer le panier
├── app.routes.ts                  # Configuration des routes
└── app.component.ts               # Composant racine

public/api/
├── bikes.json                     # Liste des vélos
├── bike_1.json                    # Détails vélo 1
├── bike_2.json                    # Détails vélo 2
├── bike_3.json                    # Détails vélo 3
├── bike_4.json                    # Détails vélo 4
├── bike_5.json                    # Détails vélo 5
└── bike_6.json                    # Détails vélo 6
```

### Services

#### ProductService
- `retrieveProducts()`: Charge la liste des vélos depuis `/api/bikes.json`
- `retrieveProduct(id)`: Charge les détails d'un vélo depuis `/api/bike_{id}.json`

#### CartService
- `addToCart(product)`: Ajoute un vélo au panier
- `removeFromCart(productId)`: Retire un vélo du panier
- `getItems()`: Récupère tous les articles du panier
- `clearCart()`: Vide le panier
- `getTotal()`: Calcule le total du panier (avec réductions)
- `getItemCount()`: Compte le nombre total d'articles

### Routes

- `/` - Page d'accueil avec le catalogue de vélos
- `/bikes/:id` - Page de détails d'un vélo
- `/cart` - Page du panier

## Données

Les données sont chargées depuis des fichiers JSON statiques situés dans le dossier `public/api/`, simulant une API backend.

### Format d'un vélo

```json
{
  "id": 1,
  "name": "Mountain Explorer Pro",
  "category": "Mountain",
  "description": "Professional mountain bike with full suspension...",
  "price": 1299.99,
  "discount": 10
}
```

## Installation et lancement

### Prérequis
- Node.js (version 18 ou supérieure recommandée)
- npm

### Installation des dépendances

```bash
npm install
```

### Lancement du serveur de développement

```bash
npm start
```

L'application sera accessible sur `http://localhost:4200`

### Build de production

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`

## Technologies utilisées

- **Angular 18.2** - Framework frontend
- **TypeScript 5.5** - Langage de programmation
- **RxJS 7.8** - Programmation réactive
- **Angular Router** - Navigation
- **HttpClient** - Requêtes HTTP
- **Standalone Components** - Architecture moderne Angular

## Design

L'application utilise un design moderne avec :
- Palette de couleurs attrayante (gradients violets/bleus)
- Cartes avec effets hover
- Layout responsive (mobile-friendly)
- Badges pour les réductions et le compteur de panier
- Animations et transitions fluides

## Auteur

Projet réalisé dans le cadre du TD Angular - FISE3 Option
