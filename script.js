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


console.log(getAverage([92, 88, 12, 77, 57, 100, 67, 38, 97, 89]))

console.log(getAverage([45, 87, 98, 100, 86, 94, 67, 88, 94, 95]))

console.log(getAverage([38, 99, 87, 100, 100, 100, 100, 100, 100, 100]))

console.log(getAverage([10, 20, 30, 40, 55, 65, 75, 83]))

console.log(getAverage([10, 20, 30, 40, 50, 60, 70, 97]));

console.log(getGrade(100));
console.log(getGrade(98));
console.log(getGrade(80));
console.log(getGrade(79));
console.log(getGrade(69));
console.log(getGrade(0));

console.log(hasPassingGrade(90));
console.log(hasPassingGrade(0));

console.log(studentMsg([92, 88, 12, 77, 57, 100, 67, 38, 97, 89], 37));
console.log(studentMsg([56, 23, 89, 42, 75, 11, 68, 34, 91, 19], 100));
console.log(studentMsg([12, 22, 32, 42, 52, 62, 72, 92], 85));
console.log(studentMsg([15, 25, 35, 45, 55, 60, 70, 60], 75));