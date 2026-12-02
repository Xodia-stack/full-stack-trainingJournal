# Charte graphique : Training Journal

Ce document décrit l'identité visuelle de l'application. Toutes les valeurs sont disponibles en **variables CSS** dans [`src/styles/variables.css`](../trainingJournal_presentation/src/styles/variables.css).

> **Règle d'or** : on n'écrit jamais une couleur, une taille ou un espacement « en dur » dans le CSS. On utilise toujours la variable correspondante : `var(--nom)`.

---

## 1. Couleurs

### Couleurs principales

| Aperçu                                                   | Nom             | Hex       | Variable                | Utilisation                                   |
| -------------------------------------------------------- | --------------- | --------- | ----------------------- | --------------------------------------------- |
| ![#C2410C](https://placehold.co/24x24/C2410C/C2410C.png) | Primaire        | `#C2410C` | `--color-primary`       | Boutons principaux, lien actif, éléments clés |
| ![#9A3412](https://placehold.co/24x24/9A3412/9A3412.png) | Primaire survol | `#9A3412` | `--color-primary-hover` | Survol des boutons principaux                 |
| ![#FFEDD5](https://placehold.co/24x24/FFEDD5/FFEDD5.png) | Primaire clair  | `#FFEDD5` | `--color-primary-light` | Badges, fonds légers                          |
| ![#1E293B](https://placehold.co/24x24/1E293B/1E293B.png) | Secondaire      | `#1E293B` | `--color-secondary`     | Éléments forts, en-têtes                      |

### Textes

| Aperçu                                                   | Nom              | Hex       | Variable               | Utilisation                        |
| -------------------------------------------------------- | ---------------- | --------- | ---------------------- | ---------------------------------- |
| ![#1F2933](https://placehold.co/24x24/1F2933/1F2933.png) | Texte            | `#1F2933` | `--color-text`         | Texte principal, titres            |
| ![#5B6573](https://placehold.co/24x24/5B6573/5B6573.png) | Texte secondaire | `#5B6573` | `--color-text-muted`   | Légendes, informations secondaires |
| ![#FFFFFF](https://placehold.co/24x24/FFFFFF/FFFFFF.png) | Texte inversé    | `#FFFFFF` | `--color-text-inverse` | Texte sur fond foncé ou orange     |

### Fonds et bordures

| Aperçu                                                   | Nom     | Hex       | Variable          | Utilisation                      |
| -------------------------------------------------------- | ------- | --------- | ----------------- | -------------------------------- |
| ![#FFFFFF](https://placehold.co/24x24/FFFFFF/FFFFFF.png) | Fond    | `#FFFFFF` | `--color-bg`      | Fond de page                     |
| ![#F4F5F7](https://placehold.co/24x24/F4F5F7/F4F5F7.png) | Surface | `#F4F5F7` | `--color-surface` | Cartes, panneaux, header, footer |
| ![#D9DDE3](https://placehold.co/24x24/D9DDE3/D9DDE3.png) | Bordure | `#D9DDE3` | `--color-border`  | Contours, séparateurs            |

### États

| Aperçu                                                   | Nom          | Hex       | Variable              | Utilisation                             |
| -------------------------------------------------------- | ------------ | --------- | --------------------- | --------------------------------------- |
| ![#15803D](https://placehold.co/24x24/15803D/15803D.png) | Succès       | `#15803D` | `--color-success`     | Confirmation d'une action               |
| ![#B91C1C](https://placehold.co/24x24/B91C1C/B91C1C.png) | Erreur       | `#B91C1C` | `--color-error`       | Messages d'erreur, bouton « Supprimer » |
| ![#FDECEC](https://placehold.co/24x24/FDECEC/FDECEC.png) | Erreur clair | `#FDECEC` | `--color-error-light` | Fond des messages d'erreur              |

### Accessibilité (contrastes)

Le texte doit avoir un contraste d'au moins **4,5:1** avec son fond (norme WCAG AA).

| Combinaison                                                | Contraste | Conforme |
| ---------------------------------------------------------- | --------- | -------- |
| Texte blanc sur primaire (`#FFFFFF` / `#C2410C`)           | 5,2:1     | ✅       |
| Texte sur fond (`#1F2933` / `#FFFFFF`)                     | 14,8:1    | ✅       |
| Texte secondaire sur fond (`#5B6573` / `#FFFFFF`)          | 5,9:1     | ✅       |
| Primaire survol sur primaire clair (`#9A3412` / `#FFEDD5`) | 6,4:1     | ✅       |
| Erreur sur erreur clair (`#B91C1C` / `#FDECEC`)            | 5,7:1     | ✅       |

> Ne jamais écrire de texte **orange clair** sur fond blanc : le contraste serait insuffisant.

---

## 2. Typographie

| Rôle          | Police               | Graisse                  | Variable       |
| ------------- | -------------------- | ------------------------ | -------------- |
| Titres        | **Barlow Condensed** | 600                      | `--font-title` |
| Texte courant | **Inter**            | 400 (normal), 600 (gras) | `--font-body`  |

Les deux polices sont chargées depuis Google Fonts dans `index.html`.

**Pourquoi ces polices ?**

- **Barlow Condensed** : étroite et dynamique, elle donne un style sportif aux titres.
- **Inter** : très lisible à l'écran, avec des chiffres clairs (séries, répétitions, charges).

### Échelle des tailles

| Élément                 | Taille           | Variable          |
| ----------------------- | ---------------- | ----------------- |
| Titre de page (`h1`)    | 40 px (2.5rem)   | `--font-size-xxl` |
| Titre de section (`h2`) | 28 px (1.75rem)  | `--font-size-xl`  |
| Titre de carte (`h3`)   | 22 px (1.375rem) | `--font-size-lg`  |
| Texte courant           | 16 px (1rem)     | `--font-size-md`  |
| Légendes, badges        | 14 px (0.875rem) | `--font-size-sm`  |

- Interligne du texte : **1.6** (`--line-height`)
- Interligne des titres : **1.2**

> On utilise des `rem` plutôt que des `px` : si l'utilisateur agrandit la police de son navigateur, tout le site suit.

---

## 3. Espacements

Tous les espacements sont des **multiples de 4 px**. On n'utilise que ces valeurs pour les `margin`, `padding` et `gap`.

| Nom | Valeur | Variable      | Exemple d'utilisation                   |
| --- | ------ | ------------- | --------------------------------------- |
| XS  | 4 px   | `--space-xs`  | Écart entre une icône et son texte      |
| SM  | 8 px   | `--space-sm`  | Écart entre un label et son champ       |
| MD  | 16 px  | `--space-md`  | Padding d'un bouton, écart entre champs |
| LG  | 24 px  | `--space-lg`  | Padding d'une carte, écart entre cartes |
| XL  | 32 px  | `--space-xl`  | Marge entre sections                    |
| XXL | 48 px  | `--space-xxl` | Grandes séparations de page             |

---

## 4. Arrondis

| Élément              | Valeur          | Variable        |
| -------------------- | --------------- | --------------- |
| Champs de formulaire | 6 px            | `--radius-sm`   |
| Boutons              | 8 px            | `--radius-md`   |
| Cartes, panneaux     | 12 px           | `--radius-lg`   |
| Badges, avatars      | 999 px (pilule) | `--radius-full` |

---

## 5. Composants

### Boutons

| Type           | Fond              | Texte                  | Bordure                | Utilisation                                                                                                  |
| -------------- | ----------------- | ---------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Principal**  | `--color-primary` | `--color-text-inverse` | aucune                 | Action principale de la page (**une seule par écran**) : « + Nouvelle séance », « Ajouter », « Enregistrer » |
| **Secondaire** | `--color-bg`      | `--color-text`         | 1.5 px `--color-text`  | Actions secondaires : « Modifier », « Annuler »                                                              |
| **Danger**     | `--color-bg`      | `--color-error`        | 1.5 px `--color-error` | Actions destructrices : « Supprimer »                                                                        |

- Hauteur minimum : **44 px** (taille confortable au doigt sur mobile)
- Arrondi : `--radius-md`
- Survol du bouton principal : fond `--color-primary-hover`

### Cartes

- Fond : `--color-bg`
- Bordure : 1 px `--color-border`
- Arrondi : `--radius-lg`
- Padding : `--space-lg`

### Champs de formulaire

- Hauteur minimum : **44 px**
- Bordure : 1 px `--color-border`
- Arrondi : `--radius-sm`
- Focus : bordure `--color-primary`

### Badges

- Fond : `--color-primary-light`
- Texte : `--color-primary-hover`
- Arrondi : `--radius-full`
- Taille de texte : `--font-size-sm`

### Messages d'erreur

- Fond : `--color-error-light`
- Texte : `--color-error`
- Arrondi : `--radius-md`

---

## 6. Mise en page

| Règle                     | Valeur                        | Variable            |
| ------------------------- | ----------------------------- | ------------------- |
| Largeur max du contenu    | 1200 px                       | `--container-width` |
| Ombre (survol des cartes) | `0 2px 8px rgb(0 0 0 / 0.08)` | `--shadow`          |
| Durée des transitions     | 0.2 s                         | `--transition`      |

**Point de rupture responsive** : **800 px**. En dessous, les grilles passent sur une seule colonne.

---

## 7. Organisation des fichiers CSS

```
src/
├── styles/
│   ├── reset.css       # Remise à zéro des styles du navigateur
│   └── variables.css   # La charte graphique en variables CSS
└── index.css           # Styles globaux (body, titres…)
```

Ordre d'import dans `main.jsx` (**l'ordre compte**) :

```jsx
import "./styles/reset.css";
import "./styles/variables.css";
import "./index.css";
```
