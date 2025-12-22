/*
  Projet : Application de carnet de notes

  Objectif :
  Créer plusieurs fonctions permettant de :
  - calculer la moyenne des notes d'une classe
  - attribuer une note alphabétique à un étudiant
  - déterminer si un étudiant a réussi ou échoué
  - afficher un message récapitulatif pour l'étudiant

  Ce projet est réalisé dans le cadre d’un laboratoire de programmation.
*/

// Le code sera ajouté progressivement dans les prochains commits

function getAverage(scoresArr){
  let size = scoresArr.length;
  let sum = 0 ;

  for(let i=0; i < size; i++){
    sum+= scoresArr[i];
  }
  return sum / size;
}