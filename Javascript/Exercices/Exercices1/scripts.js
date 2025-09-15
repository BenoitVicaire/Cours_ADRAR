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

// // ------Exo 8------
// console.log("------Exo8------");
// function moyenne(tableau){
//     let somme=0
//     for(let i=0;i<tableau.length;i++){
//         somme=somme+tableau[i];
//     }
//     return somme/tableau.length
// }
// tableau8=[12,18,16,16,15]
// console.log(moyenne(tableau8))

// ------Exo 9------
// console.log("------Exo9------");
// let mon_objet = {
//     "clé_une":10,
//     "clé_deux":5,
//     "clé_trois":["valeur_trois","valeur_quatre"]
// };

// let afficher = "clé_deux";

// console.log(mon_objet.clé_une);
// console.log(mon_objet["clé_deux"]);
// console.log(mon_objet [afficher]);
// console.log(mon_objet.clé_trois[1]);

// let voiture = {
//     "nb_chevaux": 500,
//     "vitesse_max": 450,
//     "faiblesse": ["accélération","adhérence"]

// };
// console.log(voiture);
// let afficher = "vitesse_max";
// voiture.marque = "BMW";
// console.log(voiture);
// delete voiture.marque;
// console.log(voiture)
// console.log(voiture.hasOwnProperty("vitesse_max"));

// const voiture = {
//     "nb_chevaux": 500,
//     "vitesse_max": 450,
//     "faiblesse": ["accélération","adhérence"]

// };
// console.log(voiture);
// let afficher = "vitesse_max";
// voiture.marque = "BMW";
// console.log(voiture);
// delete voiture.marque;
// console.log(voiture)
// console.log(voiture.hasOwnProperty("vitesse_max"));

// voiture.marque="peugeot"
// voiture={ clé_random: 5}
// console.log(voiture)

// // ------Exo 10------
// console.log("------Exo10------");

// const voiture = {
//     modele: "alpharomeo",
//     id : "00001",
//     couleur : "rouge",
//     dimension : [2,4,1.50]
// }

// const marque = {
//     nomination : "BMW",
//     game : voiture
// }
// const société = {
//     nomination : "pygmalion",
//     sucursalle : marque
// }
// const corporation = {
//     nomination : "illuminati",
//     constituant : société
// }
// console.log(corporation)

// ------Exo 11------
// console.log("------Exo11------");
// let var_un = "Peter Parker", var_deux = "Spidey", var_trois = "Mary_Juana" ;

// console.log(`Salut! je suis ${var_un}, alias ${var_deux}! Vous n'auriez pas vu ma ${var_trois} par hasard?`)

// ------Exo 12------
// console.log("------Exo12------");

// const voiture = {
//     marque : "BMW",
//     model : "Gt",
//     vitesse_max : 300
// }
// const {marque,model : prix,vitesse_max} = voiture;
// console.log(marque,prix,vitesse_max);

// // ------Exo 13------
// console.log("------Exo13------");

// const notes = [12,17,8,9,11,15,14];
// const [,,francais,,,,,math] = notes;
// console.log(francais,math);

// // ------Exo 14------
// console.log("------Exo14------");
// function melange(tab){
//     for (var i=0; i<tab.length;i++){
//         const random = Math.floor(Math.random() * tab.length);
//         [tab[i],tab[random]]=[tab[random],tab[i]];
//     }
//     return tab;
// }

// console.log(melange([1,2,3,4,5,6]));

// ------Exo 15------
// console.log("------Exo15------");
// const groupe1= ["José","Hélène","Nat"];
// const groupe2= ["Chris","Nico","Joana"];

// const liste = ["Didier",...groupe2, ...groupe1];
// const liste2=[];
// liste2 = liste;
// liste2.push("Super");
// console.log(liste);
// console.log(liste2)

// Partie sur le DOM
// const titre = document.body.getElementsByTagName("h3");
// const id = document.getElementById("mon_bel_ID");
// const classe = document.body.getElementsByClassName("division1");
// const titre2 = document.querySelector("h2"); 
// const pudidee = document.querySelectorAll("h3")
// console.log(pudidee);

// function ajoutTexte(pseudo, text){
//     const newTxt = document.createElement("p");
//     newTxt.innerHTML= `<strong>${pseudo}</strong>:${text}`;
//     document.body.appendChild(newTxt);
// }

// ajoutTexte("José","Bauvais");
// ajoutTexte("Jaque","Moineau");

// // innerHTML
// const txt= document.body.getElementsByTagName("p");
// const texteTab = Array.from(txt);
// texteTab.map(txt => txt.innerHTML = "LOL HACKED");

// console.log(texteTab);

// addEventListener
// const paragraphe = document.body.querySelectorAll("p");
// const liens = document.querySelectorAll("a");

// liens[0].addEventListener("click", function() {
//     for(let i=0;i<3;i++){
//         paragraphe[i].classList.add("couleur");
//     }
// });
// liens[1].addEventListener("click", function() {
//     for(let i=0;i<3;i++){
//         paragraphe[i].classList.remove("couleur");
//     }
// });
// liens[2].addEventListener("click", function() {
//     for(let i=0;i<3;i++){
//         paragraphe[i].classList.toggle("couleur");
//     }
// });

// const link = document.querySelector("a");

// function monClic(event) {
//     event.preventDefault();
//     console.log("Bonjour");
//     link.removeEventListener("click", monClic);
// }

// link.addEventListener("click", monClic);

// Keydown
addEventListener("keydown", function(event) {
    console.log(event.key);
}) 