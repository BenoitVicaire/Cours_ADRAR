

const monTxt = document.querySelector("textarea");
const rendu = document.querySelector("div");
list_color=["red","green","blue"];
monTxt.addEventListener("keyup",() =>{
    rendu.innerHTML= marked(monTxt.value);
});

const benjamin = document.getElementById("benjamin");
let i=0;
benjamin.addEventListener("click",()=>{
    i=i%3;
    rendu.style.color = `${list_color[i]}`;
    i++;
})

localStorage.setItem("Prenom","Nom");
localStorage.setItem("BoB","Moran");
localStorage.setItem("Crocodylle","Dundee");
console.log(localStorage.getItem("BoB"));
s