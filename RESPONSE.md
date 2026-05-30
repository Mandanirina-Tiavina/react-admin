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