# Construire une application de gestion des notes (Gradebook App)

## Objectif

Créer une application JavaScript capable de calculer la moyenne des notes d'une classe, d’attribuer une lettre de grade à chaque étudiant et de déterminer si un étudiant a réussi le cours.

---

## Description du projet

Cette application comporte plusieurs fonctions :  

- `getAverage(scores)` : prend un tableau de notes et retourne la moyenne.  
- `getGrade(score)` : prend une note et retourne la lettre correspondant à la note selon le barème suivant :  

| Plage de notes | Grade |
|----------------|-------|
| 100            | "A+"  |
| 90 - 99        | "A"   |
| 80 - 89        | "B"   |
| 70 - 79        | "C"   |
| 60 - 69        | "D"   |
| 0 - 59         | "F"   |

- `hasPassingGrade(score)` : détermine si la note correspond à un grade réussi (tout sauf "F").  
- `studentMsg(scores, studentScore)` : retourne un message indiquant la moyenne de la classe, le grade de l’étudiant et s’il a réussi ou échoué le cours.  

---

---

## Fonctions attendues

```javascript

function getAverage(scores)
function getGrade(score)
function hasPassingGrade(score)
function studentMsg(scores, studentScore)

```

## Fonctionnement 

### getAverage

- Prend un tableau de notes.  
- Calcule la somme des notes.  
- Retourne la moyenne des notes.

### getGrade

- Prend une note individuelle.  
- Compare la note avec les intervalles de score.  
- Retourne la lettre correspondant à la note.

### hasPassingGrade

- Utilise la fonction `getGrade` pour obtenir le grade.  
- Si le grade est différent de "F", retourne `true`.  
- Sinon, retourne `false`.

### studentMsg

- Calcule la moyenne de la classe avec `getAverage`.  
- Calcule le grade de l’étudiant avec `getGrade`.  
- Retourne un message au format :  
  - `"Class average: moyenne. Your grade: grade. You passed the course."` si l’étudiant a réussi  
  - `"Class average: moyenne. Your grade: grade. You failed the course."` si l’étudiant a échoué

---

## Exemples

```javascript
getAverage([90, 80, 70]); // 80
getGrade(95);              // "A"
hasPassingGrade(55);       // false
studentMsg([90, 80, 70], 85); 
// "Class average: 80. Your grade: B. You passed the course."
```


---

## Compétences développées
  
### Programmation JavaScript

- Création et utilisation de fonctions
- Manipulation de tableaux (`array`)
- Utilisation de boucles et conditions (`for`, `if`)
- Retour de valeurs et types (`number`, `string`, `boolean`)

### Logique algorithmique

- Calcul de moyenne
- Attribution de grades selon des règles
- Détermination des cas de réussite ou d’échec
- Génération de messages dynamiques

## Bonnes pratiques de développement

- Structuration claire des fonctions
- Nommage explicite des variables et fonctions
- Tests simples avec console.log()
- Réutilisation de fonctions dans d’autres fonctions
- Documentation via README

---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **Node.js** | Environnement d’exécution |
| **JavaScript (ES6+)** | Logique et interactions |
| **VS Code** | Éditeur de code utilisé |

---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/gradebook-app.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js.`.

3. **Exécuter le code :**
    - Via la console du navigateur dans une page HTML liée au script ;
    - Ou via Node.js :
      ```bash
      node script.js
---









