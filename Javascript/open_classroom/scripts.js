// creer un objet
let monPersonnage = {
    nom: "wayne",
    prenom: "bruce",
    age : 35,
    couleur_preferee: "noir",
    hobbies : "tapez les méchants"
}
// ajouter une propriété à un objet
monPersonnage.vehicule ="batmobile"

// acceder à une propriété d'un objet
console.log(`${monPersonnage.prenom} ${monPersonnage.nom} à ${monPersonnage.age} et aime le ${monPersonnage.couleur_preferee}`)

// créer un tableau
const monFilmPrefere = "Titanic"
const monPremierFilm = "Le Seigneur des Anneaux"

const maCollectionDeFilms= [monFilmPrefere,monPremierFilm]

// acceder a un element du tableau
let premierFilmDuTableau = maCollectionDeFilms[0]

// afficher la taille du tableau 
const nombreDeFilms = maCollectionDeFilms.length

// ajouter une donnée au taleau avec push()
let mesFilms=["Titanic","Jurassic Park"]
mesFilms.push("retour vers le future")
console.log(mesFilms)

// supprimer une données avec pop()
mesFilms.pop()
