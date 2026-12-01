# Questions / Réponses pour l'oral

Rappel du PDF : chacun doit avoir une vision d'ensemble des **deux** présentations.

## Git & GitHub

**1. Qu'est-ce que Git ?**
Un logiciel de gestion de versions : il enregistre l'historique des modifications d'un projet.

**2. Quelle est la différence entre Git et GitHub ?**
Git est l'outil local. GitHub est un site qui héberge les dépôts Git et permet le travail collaboratif.

**3. À quoi sert `git add` ?**
À préparer (mettre en « staging ») les fichiers qui feront partie du prochain commit.

**4. Quelle est la différence entre `git add` et `git commit` ?**
`add` choisit ce qui sera enregistré ; `commit` enregistre réellement la version avec un message.

**5. Quelle est la différence entre `git pull` et `git clone` ?**
`clone` copie un dépôt pour la première fois ; `pull` met à jour un dépôt déjà copié.

**6. Pourquoi utiliser des branches ?**
Pour développer une fonctionnalité sans toucher à la version stable, puis la fusionner quand elle est prête.

**7. `git checkout` ou `git switch` ?**
Les deux changent de branche. `switch` est plus récent et plus clair (checkout fait aussi d'autres choses).

**8. Qu'est-ce qu'un conflit de fusion ?**
Deux versions modifient la même partie d'un fichier : Git demande de choisir à la main.

**9. À quoi sert `.gitignore` ?**
À lister les fichiers que Git ne doit pas suivre (fichiers temporaires, secrets, archives).

**10. Comment revoir l'historique ?**
`git log --oneline --graph --all`.

**11. Qu'est-ce qu'une Pull Request ?**
Une demande sur GitHub pour relire et fusionner une branche dans `main`.

## JavaScript / DOM

**12. Qu'est-ce que le DOM ?**
La représentation de la page HTML sous forme d'arbre d'objets que JavaScript peut modifier.

**13. `getElementById` ou `querySelector` ?**
`getElementById` cherche par id seulement. `querySelector` accepte n'importe quel sélecteur CSS (`#id`, `.classe`, `balise`) et renvoie le premier résultat.

**14. Différence entre `querySelector` et `querySelectorAll` ?**
Le premier renvoie un seul élément, le second une liste de tous les éléments.

**15. `textContent` ou `innerHTML` ?**
`textContent` insère du texte brut (sûr). `innerHTML` interprète le HTML (risque d'injection si le texte vient de l'utilisateur).

**16. `style` ou `classList` ?**
`style` modifie une propriété précise ; `classList` ajoute/enlève des classes CSS, ce qui garde le style dans le fichier CSS.

**17. Que fait `addEventListener` ?**
Il associe une fonction à un événement sur un élément.

**18. Différence entre `input` et `change` ?**
`input` se déclenche à chaque frappe ; `change` quand la valeur est validée (perte du focus, choix dans une liste).

**19. Pourquoi `preventDefault()` dans le formulaire ?**
Pour empêcher le rechargement de la page afin de faire notre propre validation.

**20. Pourquoi mettre `<script>` à la fin du `body` ?**
Pour que les éléments HTML existent déjà quand le script les cherche.

**21. Comment fonctionne le compteur ?**
Une variable est augmentée à chaque clic puis écrite dans la page avec `textContent`.

**22. Pourquoi `novalidate` sur le formulaire ?**
Pour désactiver la validation automatique du navigateur et utiliser la nôtre.
