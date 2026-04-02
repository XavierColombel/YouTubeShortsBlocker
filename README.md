# 🚫 YouTube Shorts Blocker

> **FR** — Une extension Chrome qui supprime toutes les vidéos Shorts de YouTube. Définitivement.
>
> **EN** — A Chrome extension that removes all Shorts videos from YouTube. For good.

---

## 🇫🇷 Français

### Pourquoi ?

Les Shorts, c'est un piège à dopamine. Tu ouvres YouTube pour regarder un tuto, et 45 minutes plus tard tu es encore en train de scroller des vidéos de 30 secondes. **C'est fini.**

### Ce qui est bloqué

| Élément | Statut |
|---|---|
| Shelf Shorts sur la page d'accueil | ✅ Supprimé |
| Shorts dans les résultats de recherche | ✅ Supprimé |
| Shorts dans les recommandations | ✅ Supprimé |
| Bouton Shorts dans la barre latérale | ✅ Supprimé |
| Onglet Shorts sur les chaînes | ✅ Supprimé |
| Notifications Shorts | ✅ Supprimé |
| Navigation vers `/shorts/xxx` | ✅ Redirigé vers `/watch?v=xxx` |

### Installation

1. **Télécharge** ce repo (bouton vert `Code` → `Download ZIP`) ou clone-le :
   ```sh
   git clone https://github.com/XavierColombel/YouTubeShortsBlocker.git
   ```
2. Ouvre **Chrome** et va sur `chrome://extensions`
3. Active le **Mode développeur** (en haut à droite)
4. Clique sur **Charger l'extension non empaquetée**
5. Sélectionne le dossier `YouTubeShortsBlocker`
6. Ouvre YouTube. **Respire.** Les Shorts ont disparu.

### Comment ça marche

- Un fichier **CSS** injecté au chargement masque instantanément tous les éléments Shorts connus
- Un **MutationObserver** en JavaScript surveille en continu le DOM et supprime les nouveaux éléments Shorts chargés dynamiquement (scroll infini, navigation SPA)
- Si tu atterris sur une URL `/shorts/`, tu es **automatiquement redirigé** vers le player classique

---

## 🇬🇧 English

### Why?

Shorts are a dopamine trap. You open YouTube to watch a tutorial, and 45 minutes later you're still scrolling through 30-second videos. **Not anymore.**

### What's blocked

| Element | Status |
|---|---|
| Shorts shelf on home page | ✅ Removed |
| Shorts in search results | ✅ Removed |
| Shorts in recommendations | ✅ Removed |
| Shorts button in sidebar | ✅ Removed |
| Shorts tab on channels | ✅ Removed |
| Shorts notifications | ✅ Removed |
| Navigation to `/shorts/xxx` | ✅ Redirected to `/watch?v=xxx` |

### Installation

1. **Download** this repo (green `Code` button → `Download ZIP`) or clone it:
   ```sh
   git clone https://github.com/XavierColombel/YouTubeShortsBlocker.git
   ```
2. Open **Chrome** and go to `chrome://extensions`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked**
5. Select the `YouTubeShortsBlocker` folder
6. Open YouTube. **Breathe.** Shorts are gone.

### How it works

- A **CSS** file injected at page load instantly hides all known Shorts elements
- A **MutationObserver** in JavaScript continuously watches the DOM and removes any new Shorts elements loaded dynamically (infinite scroll, SPA navigation)
- If you land on a `/shorts/` URL, you're **automatically redirected** to the classic player

---

## 🛠 Tech

- Manifest V3
- Vanilla JS — zero dependencies
- CSS `:has()` selectors for robust element matching
- ~60 lines of code total

## 📄 License

MIT — Do whatever you want with it.

---

## 🚀 Le Reacteur

Cette extension a été créée par le CEO de **[Le Reacteur](https://www.lereacteur.io)**, le bootcamp développeur web et mobile basé à Paris. JavaScript, React, React Native, Node.js — 10 semaines pour changer de vie.

*This extension was built by the CEO of **[Le Reacteur](https://www.lereacteur.io)**, the web & mobile developer bootcamp based in Paris. JavaScript, React, React Native, Node.js — 10 weeks to change your life.*
