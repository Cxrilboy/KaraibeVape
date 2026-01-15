# KaraïbeVape - Site E-commerce de Puffs

Site web moderne et minimaliste pour la vente en ligne de puffs et cigarettes électroniques en Guadeloupe.

## 🎨 Charte Graphique

Le design est basé sur les couleurs du logo :
- **Bleu Navy** (#1B3A5F) - Couleur principale
- **Turquoise** (#4ECDC4) - Couleur secondaire
- **Orange** (#FF6B35) - Accent
- **Or** (#FFB627) - Accent secondaire

## 🚀 Fonctionnalités Actuelles

### ✅ Complétées
- Header responsive avec navigation
- Footer complet avec liens et informations
- Système de routing dynamique (SPA)
- Panier d'achat fonctionnel avec localStorage
- Pages de base (Accueil, Produits, À Propos, Contact)
- Design épuré et minimaliste
- Animations et transitions fluides
- Responsive (Mobile, Tablette, Desktop)

### 🔄 À Développer
- Page produits avec catalogue
- Système de paiement en ligne
- Page de compte utilisateur
- Système de recherche
- Newsletter
- Système d'authentification
- Page de commande et checkout
- Gestion des favoris

## 📁 Structure du Projet

```
KaraibeVape/
│
├── index.html                  # Page principale
├── README.md                   # Documentation
│
├── styles/
│   ├── main.css               # Styles globaux et variables
│   ├── header.css             # Styles du header
│   ├── footer.css             # Styles du footer
│   └── pages.css              # Styles des pages
│
├── js/
│   ├── app.js                 # Application principale
│   ├── router.js              # Système de routing
│   └── cart.js                # Gestion du panier
│
└── images/
    └── logo.png               # Logo KaraïbeVape
```

## 🛠️ Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes (Grid, Flexbox, Animations)
- **JavaScript ES6+** - Logique applicative
- **LocalStorage** - Persistance du panier

## 🎯 Prochaines Étapes

1. **Module Produits**
   - Création de la base de données produits
   - Grille de produits avec filtres
   - Page détail produit
   - Système d'ajout au panier

2. **Module Paiement**
   - Intégration Stripe ou PayPal
   - Page de checkout
   - Confirmation de commande
   - Email de confirmation

3. **Module Utilisateur**
   - Inscription / Connexion
   - Profil utilisateur
   - Historique des commandes
   - Adresses de livraison

## 💻 Développement Local

1. Ouvrir le projet dans VS Code
2. Utiliser l'extension "Live Server" ou ouvrir `index.html` dans un navigateur
3. Le site fonctionne entièrement en local, pas de serveur nécessaire pour le moment

## 📱 Responsive Design

Le site est optimisé pour toutes les tailles d'écran :
- 📱 Mobile : < 480px
- 📱 Tablette : 481px - 768px
- 💻 Desktop : > 769px

## 🎨 Design System

### Typographie
- Font principale : Poppins (Google Fonts)
- Tailles : 12px à 48px (système modulaire)

### Espacements
- Système d'espacement de 4px à 64px
- Variables CSS pour cohérence

### Composants
- Boutons : Primary, Secondary, Outline
- Cartes : Shadow et hover effects
- Formulaires : Style unifié
- Notifications : Toast system

## 📄 License

© 2026 KaraïbeVape - Tous droits réservés

---

Développé avec ❤️ pour KaraïbeVape
