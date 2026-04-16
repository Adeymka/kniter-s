# Knitter’s 🇧🇯 - Plateforme Digitale

Ce projet est la plateforme digitale complète pour la marque **Knitter’s**.

## 🚀 Stack Technique

- **Frontend**: React JS (Vite)
- **Styling**: Tailwind CSS v4
- **Backend**: Supabase (Database + API)
- **Commandes**: Intégration WhatsApp

## 📂 Structure du Projet

L'architecture est organisée pour faciliter le développement modulaire :

- `src/components/layout`: Éléments globaux (Header, Footer, Navbar).
- `src/components/ui`: Composants réutilisables (Boutons, Cards, Inputs).
- `src/pages`: Composants de page principaux (Accueil, Boutique, Blog, etc.).
- `src/hooks`: Logique métier réutilisable et hooks personnalisés.
- `src/lib`: Configuration des bibliothèques externes (ex: client Supabase).
- `src/styles`: Fichiers CSS globaux.
- `src/utils`: Fonctions utilitaires.
- `supabase/`: Scripts SQL pour la base de données.

## 🛠️ Installation

1. Cloner le repository.
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Créer un fichier `.env` à la racine en copiant `.env.example` et en remplissant les informations Supabase.
4. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```

## 🗄️ Base de Données (Supabase)

Le schéma de la base de données se trouve dans `supabase/schema.sql`. Il contient les tables suivantes :
- `categories`: Catégories de produits.
- `products`: Catalogue des vêtements et accessoires.
- `gallery`: Photos pour le portfolio.
- `blog_posts`: Articles et tutoriels.
- `testimonials`: Témoignages clients.

## 🎨 Identité Visuelle

Les couleurs de la marque sont configurées dans `src/index.css` via les variables CSS de Tailwind v4 :
- `--color-brand-blue-royal`: Bleu roi (Branding principal)
- `--color-brand-blue-sky`: Bleu ciel (Hover / Accent)
- `--color-brand-orange`: Orange (CTA)

## 📞 Système de Commande

Les commandes se font via WhatsApp. Le bouton de commande doit générer un lien vers :
`https://wa.me/{numero}?text={message_pre_rempli}`

Le numéro doit être configuré dans `VITE_WHATSAPP_NUMBER`.
