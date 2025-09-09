// Écrire une fonction qui prend un tableau en entrée et affiche le dernier élément de ce tableau.
let tab1=[5,5,8,3,6,4,9]
function last(tableau){
    console.log(tableau[tab1.length-1]);
}
last(tab1);
// Écrire une fonction qui prend un tableau en entrée et retourne le dernier élément de ce tableau.
function last(tableau){
    return tableau[tableau.length-1];
}
// Écrire une fonction qui prend en entrée un tableau et qui retourne le minimum de ce tableau.
function min(tableau){ 
    if(tableau.length==1){
        return tableau[0];
    }
    if(tableau.length==0){
        console.log("pas de valeur dans le tableau")
    }
    let minimum=tableau[0];
    for(let i=1;i<tableau.length;i++){
        if (tableau[i]<minimum){
            minimum=tableau[i];
        }
    }
    return minimum;
}

// Écrire une fonction qui prend en entrée un tableau et qui retourne le maximum de ce tableau.
function max(tableau){
    
    if(tableau.length==1){
        return tableau[0];
    }
    if(tableau.length==0){
        console.log("pas de valeur dans le tableau")
    }
    let maximum=tableau[0];
    for(let i=1;i<tableau.length;i++){
        if (tableau[i]>maximum){
            maximum=tableau[i];
        }
    }
    return maximum;
}

console.log(max(tab1));
// [Plus difficile - bonus] Écrire une fonction qui prend en entrée un tableau de nombres positifs et qui retourne la deuxième plus grande valeur du tableau.
function second_max(tableau){
    if(tableau.length==1){
        return tableau[0];
    }
    if(tableau.length==0){
        console.log("pas de valeur dans le tableau")
    }

    let sorted_tab=tableau;
    sorted_tab.sort();
    // console.log(tableau);
    // for(let i=0;i<tableau.length;i++){
    //     if((i+1)<tableau.length && tableau[i]>tableau[i+1]);
    //         tableau.push(tableau.pop());
    // }
    // console.log(sorted_tab);
    return tableau[tableau.length-2];
}
console.log(second_max(tab1));
// Écrire une fonction qui prend en entrée un tableau et un nombre et qui retourne le nombre de fois que ce nombre apparaît dans le tableau.
function digit_count_in_tab(tableau,digit){
    let count=0;
    for(let i=0;i<tableau.length;i++){
        if (tableau[i]==digit){
            count+=1;
        }
    }
    return count;
}
console.log(digit_count_in_tab(tab1,5));
// Écrire une fonction qui prend en entrée un tableau et un nombre et qui retourne true si le nombre existe dans le tableau, false sinon.
function is_digit_in_tab(tableau,digit){
    let result=false;
    for(let i=0;i<tableau.length;i++){
        if(tableau[i]==digit){
            result=true;
        }
    }
    return result;
}
console.log(is_digit_in_tab(tab1,5));
// [Bonus] Suite de l'exo : on **sait** que le tableau reçu est trié (on ne le vérifie pas). Comment exploiter cette information pour améliorer la recherche d'un élément ?
console.log("better fonction")
function is_number_in_tab_but_better(tableau,number){

    function chercher_chiffre(start,end){
        count=0;
        if (start>end){
            return false;
        }
        let middle=(start+end)/2;
        if(number==tableau[middle]){
            return true;
        }
        if(number<tableau[middle]){
            return chercher_chiffre(start,middle-1);
        }else{
            return chercher_chiffre(middle+1,end);
        }
        count++;
    }  
    return chercher_chiffre(0,tableau.length-1); 
}
console.log(is_number_in_tab_but_better(tab1.sort(),8));
// Créer un tableau qui contient [1,2,3,...,7777].

function create_tab(name,range,max){
    for(let i=0;i<max+1;i+=range){
        name.push(i);
    }
}
let petit_tableau=[];
create_tab(petit_tableau,1,7777);
// Créer un tableau qui contient [10,20,30,...,77770].
let grand_tableau=[];
create_tab(grand_tableau,10,77770);
// En se servant du tableau précédent, créer un tableau qui contient [5,10,15,...,38885].
let moyen_tableau=[];
for(let i=0;i<grand_tableau.length;i++){
    moyen_tableau.push(grand_tableau[i]/2);
}
console.log(moyen_tableau);
// Écrire une fonction qui prend un tableau en entrée et qui en supprime les dernières valeurs, tant qu'elles sont inférieures à 50.
let test_tab=[0,50,89,63,78,93,45,21,58,45,35,96,53,45];
function racisme_anti_moins_de_cinquante(tableau){
    while(tableau[tableau.length-1]<50){
        tableau.pop();
    }
}
console.log(test_tab);
racisme_anti_moins_de_cinquante(test_tab);
console.log(test_tab);
// console.log(leNomDeVotreFonction([1,45,88,54,23,-100,12])); // doit afficher [1,45,88,54]