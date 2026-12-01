# Guide Git & GitHub (en français simple)

## 1. Introduction

**Git** est un logiciel qui garde l'historique de ton projet. À chaque étape importante, tu enregistres une « photo » (un *commit*). Tu peux revenir en arrière, voir qui a changé quoi, et travailler à plusieurs sans écraser le travail des autres.

## 2. Git vs GitHub

| Git                                                       |GitHub 
|------------------------------------------                 |--------
| Outil installé sur ton ordinateur                         | Site web (plateforme) 
| Fonctionne sans Internet                                  | Nécessite Internet             
| Gère les versions                                         | Héberge les dépôts et facilite le travail d'équipe (pull requests, issues) 

Image à retenir : **Git = le moteur, GitHub = le garage en ligne où l'on dépose son projet.**

## 3. Installation et configuration

```bash
git --version                            
git config --global user.name  "Hanae Sokri"   
git config --global user.email "hanaesokri@gmail.com"  
git config --list                          
```

## 4. Commandes fondamentales

Le trajet d'un fichier : dossier de travail → `git add` → zone de préparation (staging) → `git commit` → dépôt local → `git push` → GitHub.

| Commande                    | Explication simple 
|----------                   |--------------------
| `git init`                  | Transforme le dossier en dépôt Git (crée le dossier caché `.git`). 
| `git status`                | Montre l'état : fichiers modifiés, préparés ou non suivis. 
| `git add fichier`           | Prépare un fichier pour le prochain commit. `git add .` prépare tout. 
| `git commit -m "message"`   | Enregistre la photo avec un message qui explique le changement. 
| `git log`                   | Affiche l'historique des commits. `git log --oneline --graph` donne une vue compacte. 

## 5. GitHub

| Commande                    | Explication simple 
|----------                   |--------------------
| `git remote add origin URL` | Relie ton dépôt local au dépôt GitHub (nommé `origin`). 
| `git push -u origin main`   | Envoie tes commits sur GitHub (le `-u` mémorise la destination). 
| `git pull`                  | Récupère les nouveautés de GitHub et les fusionne chez toi. 
| `git clone URL`             | Copie un dépôt GitHub entier sur ton ordinateur. 

## 6. Branches

Une **branche** est une ligne de développement parallèle. On y essaie une nouvelle fonction sans risquer de casser la version stable (`main`).

| Commande            | Explication simple      
|----------           |--------------------     
| `git branch`        | Liste les branches. 
| `git branch nom`    | Crée une branche. 
| `git switch nom`    | Change de branche (version moderne). 
| `git checkout nom`  | Même chose (ancienne commande). 
| `git switch -c nom` | Crée **et** va sur la branche. 
| `git merge nom`     | Fusionne la branche `nom` dans la branche où tu es. 
| `git branch -d nom` | Supprime la branche après la fusion. 

## 7. Démonstration réalisée dans ce projet

Voici ce qui a été fait (tu peux le montrer avec `git log --oneline --graph --all`) 

```bash
git init -b main                         # création du dépôt, branche principale "main"

git add index.html .gitignore            # préparer
git commit -m "Commit 1 : structure HTML ..."

git add style.css
git commit -m "Commit 2 : ajout du style CSS ..."

git add script.js
git commit -m "Commit 3 : ajout des interactions JavaScript"

git add README.md Guide_*.md Questions_Reponses.md
git commit -m "Commit 4 : documentation"

git switch -c feature/mode-sombre  

# nouvelle branche pour une fonction « mode sombre »

# ... modification de index.html, style.css, script.js ...
git add .
git commit -m "Commit 5 : ajout du mode sombre"

git switch main                          # retour sur la branche principale
git merge --no-ff feature/mode-sombre    # fusion (crée un commit de fusion visible)
git branch -d feature/mode-sombre        # nettoyage
```

Remarque : `--no-ff` force la création d'un commit de fusion, pratique pour voir la branche dans le graphe.

## 8. Publication sur GitHub 

 Dans le terminal du projet :

```bash
git remote add origin https://github.com/hanae280/Projet_Git_JavaScript
git push -u origin main
```

## 9. Workflow collaboratif 

1. `git pull` : récupérer la dernière version.
2. `git switch -c ma-branche` : créer sa branche.
3.  Travailler et faire des `commit`.
4. `git push -u origin ma-branche` : envoyer la branche.
5.  Ouvrir une **Pull Request** sur GitHub, faire relire, fusionner dans `main`, supprimer la branche.

## 10. Bonnes pratiques et erreurs fréquentes

**Bonnes pratiques**
- Des commits petits, avec un message clair (« Ajout du compteur », pas « modif »).
- Faire `git status` souvent.
- Une branche par fonctionnalité.
- `git pull` avant de commencer à travailler.

**Erreurs fréquentes**
- Oublier `git add` avant `git commit` (le commit sera vide).
- Travailler directement sur `main` en équipe.
- Oublier `git pull` → conflit de fusion.
- Commiter des fichiers inutiles ou secrets (mots de passe) : utiliser `.gitignore`.
- Ne pas configurer `user.name` / `user.email`.

**Conflit de fusion** : si deux personnes modifient la même ligne, Git marque le fichier avec `<<<<<<<`, `=======`, `>>>>>>>`. On choisit la bonne version à la main, puis `git add` et `git commit`.
