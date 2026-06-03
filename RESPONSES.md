Reponse 1.1: dataProvider represente les requete HTTP
ici elle le declare pour ensuite utiliser les donner du db dans le front de react admin
Reponse 1.2: au chargement de la liste la requete http envoyée est GET
Reponse 2.1: rowClick"edit" sur Datagrid sert a ouvrir la page d'edit en cliquant sur la ligne au lieu de cliquer sur le boutton edit lui meme
Reponse 2.2: passer a perPage a 2 fixe le nombre de employee affiché sur une page a 2
Reponse 3.1: Sans prenom le form ne ce soumet pas, il me dit de remplir le champ car c'est en required
Repose 3.2: Mettre salaire a 500 bloque aussi la soumission car la valeur minimum est de 1500, et il le dit clairement
Reponse 4.1: pour modifier on utilise PUT
Reponse 4.2: useRecordContext() est disponible quand on appel un component qui affiche les information, comme edit ou show
Reponse 5.1: SimpleShowLayout affiche une liste et TabbedShowLayout lui affiche un tableau, les deux montrent les infos mais ont des style different
Reponse 6.1: ReferenceField genere un GET /employees/:id, par exemple si le managerId est 5 ca fait GET /employees/5
Reponse 6.2: Si le managerId ne correspond a aucun employe la cellule reste vide ou affiche rien
Reponse 7.1: La soumission de InternCreate emet un POST /interns
Reponse 7.2: J'utilise useWatch de react-hook-form pour lire la valeur de remunere en temps reel, comme ca j'affiche ou cache le champ salaire selon que la case est cochee ou pas
Reponse 8.1: useGetOne charge manuellement un enregistrement avec les etats loading error et data, ReferenceField charge automatiquement la reference depuis le contexte. On prefere useGetOne quand on veut un controle total et ReferenceField quand on est dans un Show ou un Datagrid
Reponse 8.2: Si useGetOne recoit id undefined sans enabled, il envoie une requete GET /undefined qui renvoie une erreur 404. L'option enabled empeche la requete de partir tant que l'id est undefined
Reponse 9.1: useGetList charge une liste avec n'importe quel filtre, ReferenceManyField charge les ressources liees automatiquement par foreign key. useGetList est indispensable quand on a besoin d'un filtre dynamique comme un filtre par departement
Reponse 9.2: Avec pagination: { page: 1, perPage: 1 } on recupere seulement le total depuis le Content-Range sans charger tous les employes
Reponse 10.1: useUpdate utilise PUT par defaut. ra-data-json-server utilise PATCH automatiquement
Reponse 10.2: previousData sert a restaurer l'etat precedent si la mutation echoue en mode undoable. Si on l'omet le cache peut rester incoherent apres une erreur
Reponse 11.1: useCreate est un hook bas niveau qui fait juste l'appel API sans UI, <Create> est un composant complet avec formulaire validation et navigation integrees
Reponse 11.2: React-Admin invalide automatiquement le cache de la liste dans onSuccess, la liste se met a jour sans rechargement manuel
Reponse 12.1: Les 4 appels se font en parallele car chaque useGetList est lance independamment au montage du composant
Reponse 12.2: perPage:1 est preferable car on a besoin seulement du total et pas des donnees, ca minimise le transfert reseau