# 🌿 FloraDesk

**Application de gestion d'inventaire d'une pépinière**

## 1. Description du projet

FloraDesk est une application web destinée à faciliter la gestion quotidienne de l'inventaire d'une pépinière spécialisée dans la culture de plantes ornementales, aromatiques et fruitières.

L'application permet de consulter les plantes disponibles, de gérer les informations de l'inventaire et de suivre les niveaux de stock à travers une interface simple et intuitive.

## 2. Fonctionnalités

Les principales fonctionnalités du projet sont :

- Chargement des données initiales depuis un fichier JSON.
- Affichage dynamique des plantes sous forme de cartes.
- Ajout de nouvelles plantes.
- Modification des informations des plantes.
- Suppression des plantes avec confirmation.
- Validation des formulaires à l'aide d'expressions régulières (Regex).
- Affichage d'un indicateur pour les plantes dont le stock est inférieur ou égal à 5.
- Tableau de bord avec les indicateurs clés :
  - Nombre total de références.
  - Quantité totale de plantes.
  - Valeur totale de l'inventaire en DH.
- Recherche par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom, prix et quantité en stock.
- Affichage d'un état vide lorsqu'aucune plante ne correspond aux critères.
- Widget météo utilisant l'API Open-Meteo avec des conseils d'entretien.

## 3. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| CSS3 | Styles personnalisés |
| Tailwind CSS | Mise en forme et design responsive |
| JavaScript ES6+ | Logique et interactions |
| JavaScript Modules | Organisation du code |
| Fetch API | Chargement des données |
| JSON | Stockage des données initiales |
| Open-Meteo API | Données météorologiques |
| Git & GitHub | Gestion des versions |

## 4. Captures d'écran

### Tableau de bord
<img width="1340" height="525" alt="image" src="https://github.com/user-attachments/assets/e74263b7-74d3-4b74-80be-d7dcf4c22327" />



### Inventaire des plantes
<img width="1341" height="984" alt="image" src="https://github.com/user-attachments/assets/d35f984d-1c2a-4f5a-94e0-fe16a45cb036" />


### Formulaire d'ajout / modification
<img width="581" height="781" alt="image" src="https://github.com/user-attachments/assets/3a3e9df8-7d58-42d6-820e-e4d7e88be06c" />


## 5. Instructions de lancement

### Prérequis

- Un navigateur web moderne.
- Visual Studio Code.
- Node.js et npm.
- L'extension Live Server pour Visual Studio Code.

### Installation

1. Cloner le dépôt :

```bash
git clone https://github.com/marouaneTZn/FloraDesk.git
```

2. Accéder au dossier du projet :

```bash
cd FloraDesk
```

3. Installer les dépendances :

```bash
npm install
```

4. Lancer Tailwind CSS en mode surveillance :

```bash
npx @tailwindcss/cli -i ./style/style.css -o ./style/output.css --watch
```

5. Ouvrir le fichier `index.html` avec Live Server depuis Visual Studio Code.

L'application sera accessible dans le navigateur.

## 6. Structure du projet

```text
FloraDesk/
├── assets/
├── js/
│   ├── dashboard.js
│   ├── main.js
│   ├── plantsService.js
│   ├── ui.js
│   ├── validation.js
│   └── weatherService.js
├── style/
│   ├── style.css
│   └── output.css
├── index.html
├── plants.json
├── package.json
└── README.md
```

## 7. Auteur

**Marouane Touzani**

Projet réalisé dans le cadre de la formation Full Stack Web Development à YouCode.
