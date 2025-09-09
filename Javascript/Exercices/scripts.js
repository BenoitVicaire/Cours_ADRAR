// //------Exo1------
// console.log("------Exo1------")
// let carte_un = "tortank" ,carte_deux="Typhlosion";
// console.log("carte un vaut",carte_un,"carte deux vaut",carte_deux);
// let temp="";

// temp=carte_un;
// carte_un=carte_deux;
// carte_deux=temp;

// console.log("carte un vaut",carte_un,"carte deux vaut",carte_deux);

// //------Exo 2------
// console.log("------Exo2------")
// let name_of_random = "titeuf";
// let age_of_random = 15;
// let phrase_de_bienvenue=("Bienvenue "+name_of_random+"tu as "+ age_of_random+" ans, c'est la giga teuf!");
// console.log(phrase_de_bienvenue);

// //------Exo 3------
// console.log("------Exo3------")
// name_of_random="mot de votre choix"
// console.log(name_of_random[name_of_random.length-1])

// //------Exo 4------
// console.log("------Exo4------");
// let name_two="Bombadill";
// let nickname="Tom";
// let initiale="";
// initiale+=nickname[0]+name_two[0];
// let phrase = [];
// phrase.push(name_two,nickname,initiale);
// console.log(phrase);

// //------Exo 5------
// console.log("------Exo5------");
// let note_A= 15;
// let note_B=20;

// function moyenne(A,B){
//     return (note_A+note_B)/2
// }
// console.log(moyenne(note_A,note_B))

// //------Exo 6------
// console.log("------Exo6------");
// function mention(tableau){
//     let somme=0
//     for(let i=0;i<tableau.length;i++){
//         somme=somme+tableau[i];
//     }

//     if (somme/tableau.length>=15){
//         return ("Tres bien");
//     }
//     else if (somme/tableau.length>=10){
//         return ("Assez bien");
//     }
//     else {
//         return ("refus");
//     }
// }
// let tab=[9,8,10];
// console.log(mention(tab));

// // ------Exo 7------
// console.log("------Exo7------");

// var i=0;
// var dessin = [];
// while (i<10){
//     i++;
//     dessin.push("#");
//     console.log(dessin);
// }

// ------Exo 8------
console.log("------Exo8------");
function moyenne(tableau){
    let somme=0
    for(let i=0;i<tableau.length;i++){
        somme=somme+tableau[i];
    }
    return somme/tableau.length
}
tableau8=[12,18,16,16,15]
console.log(moyenne(tableau8))