# Assistant pédagogique pour élèves dyslexiques

Application web qui accompagne les élèves atteints de dyslexie dans la lecture, l'orthographe
et la compréhension, avec une interface adaptée à leurs besoins. Elle propose des espaces
séparés pour les élèves, les enseignants et les administrateurs.

Projet de Fin d'Année 2024/2025, 3ème année Ingénierie Informatique et Réseaux,
École Marocaine des Sciences de l'Ingénieur (EMSI), Rabat.

**Réalisé par :** Meriem El Oualfi, Wafae Boutarfa
**Encadrante :** Dr. Hasnââ Chaabi

## Fonctionnalités

### Élève
- Authentification
- Lecture audio des histoires (synthèse vocale)
- Exercices d'orthographe : écouter le mot, voir l'indice, puis l'écrire
- Aide à la correction orthographique lors de la rédaction
- Personnalisation de l'affichage (taille du texte, couleurs, etc.)
- Consultation de sa progression et de ses résultats

### Enseignant
- Suivi de la progression des élèves
- Attribution d'exercices aux élèves
- Ajout, modification et suppression de mots d'orthographe

### Administrateur
- Gestion des comptes (élèves, enseignants)
- Gestion du contenu et des exercices
- Ajout, modification et suppression de mots d'orthographe (avec description)
- Tableau de bord

## Conception de l'interface

L'interface suit des règles ergonomiques adaptées à la dyslexie : navigation simple,
typographie lisible et tailles ajustables, bon contraste, interface épurée pour limiter
la charge cognitive, messages d'erreur clairs et bienveillants.

## Technologies

| Partie | Outils |
|--------|--------|
| Front-end | React, TypeScript, Tailwind CSS, React Router, Axios, Lucide React |
| Back-end | Django 4.2, Django REST Framework |
| Base de données | SQLite3 |
| Extensions Django | django-cors-headers, django-filter |

## Structure du projet

```
[nom-du-dépôt]/
├── [backend]/     # API Django REST Framework
├── [frontend]/    # Application React + TypeScript
└── README.md
```

## Installation

### Prérequis

- Python 3.9 ou plus
- Node.js 16 ou plus et npm

### Back-end

```bash
cd [backend]
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS / Linux
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

L'API est disponible sur http://127.0.0.1:8000.

### Front-end

```bash
cd [frontend]
npm install
npm run dev        # ou npm start, selon votre configuration
```

L'application s'ouvre sur l'adresse affichée dans le terminal.
Le front-end doit pointer vers l'URL de l'API (`http://127.0.0.1:8000`).

## Auteures

**Meriem El Oualfi** : [@meriemeloualfi](https://github.com/meriemeloualfi)
