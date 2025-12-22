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

function getGrade(studentScore){

  if(studentScore === 100){
    return "A+";
  } else if (studentScore >= 90 && studentScore <= 99){
    return "A";
  } else if (studentScore >= 80 && studentScore <= 89){
    return "B";
  } else if(studentScore >= 70 && studentScore <= 79){
    return "C"; 
  } else if(studentScore >= 60 && studentScore <= 69){
    return "D"; 
  } else if(studentScore >= 0 && studentScore <= 59){
    return "F"; 
  }

}

function hasPassingGrade(grade){
  let literalScore = getGrade(grade)
  if (literalScore != "F"){
    return true;
  }else{
    return false;
  }

}


function studentMsg(scoresArr,score){

  let average = getAverage(scoresArr);
  let grade = getGrade(score);

  if(hasPassingGrade(score)){
    return `Class average: ${average}. Your grade: ${grade}. You passed the course.` 
  }else{
    return `Class average: ${average}. Your grade: ${grade}. You failed the course.`
  }
}