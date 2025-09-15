const liste_mots = ["Cachalot","Pétunia","Serviette"];
let score=0;

while(i<3){
    let mot_utilisateur = prompt(`Tappez le mot :${liste_mots[i]} `)
    if(mot_utilisateur==liste_mots[i]){
        score+=1;
        i++;
    }
    
    
}
