# React ChatBot

Une application React chat bot avec une interface moderne similaire à ChatGPT.

## Fonctionnalités

- 💬 Interface de chat intuitive et moderne
- 🤖 Réponses simulées de bot IA
- ⌨️ Saisie de messages avec support des raccourcis clavier (Entrée pour envoyer)
- 📱 Design responsive
- 🎨 Interface sombre élégante
- ⚡ Indicateur de frappe animé
- 🔄 Défilement automatique vers les nouveaux messages

## Installation

1. Clonez ou téléchargez ce projet
2. Naviguez vers le dossier du projet :
   ```bash
   cd react-chatbot
   ```

3. Installez les dépendances :
   ```bash
   npm install
   ```

4. Lancez l'application en mode développement :
   ```bash
   npm run dev
   ```

5. Ouvrez votre navigateur et allez sur `http://localhost:3000`

## Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Construit l'application pour la production
- `npm run preview` - Prévisualise la version de production

## Technologies utilisées

- **React 18** - Framework JavaScript
- **Vite** - Outil de build rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **Lucide React** - Icônes modernes

## Structure du projet

```
src/
├── components/
│   ├── ChatBot.jsx      # Composant principal
│   ├── Message.jsx      # Affichage des messages
│   ├── MessageInput.jsx # Zone de saisie
│   └── TypingIndicator.jsx # Indicateur de frappe
├── App.jsx              # Composant racine
├── main.jsx             # Point d'entrée
└── index.css            # Styles globaux
```

## Personnalisation

Vous pouvez facilement personnaliser :
- Les couleurs dans `tailwind.config.js`
- Les réponses du bot dans `ChatBot.jsx`
- Les styles dans les composants
- Ajouter de nouvelles fonctionnalités comme l'historique des conversations

## Prochaines étapes

- Intégration avec une vraie API d'IA (OpenAI, etc.)
- Sauvegarde de l'historique des conversations
- Support des fichiers et images
- Mode multi-utilisateurs
- Thèmes personnalisables
