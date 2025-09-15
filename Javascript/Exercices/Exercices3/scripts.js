list_color=["red","green","blue"];

const unTruc = document.querySelector("h1");
addEventListener("mouseout",function(){
    unTruc.style.display = "block";
})
let i=0;
this.addEventListener("click",function(){
    i=i%3;
    unTruc.style.color = `${list_color[i]}`;
    i++;
})

const bar = document.querySelector(".bar");
addEventListener("scroll",function(){
    const scrollMax = document.body.scrollHeight - innerHeight;
    const onEstOu = pageYOffset / scrollMax*100;
    bar.style.width = onEstOu + "%";

        console.log(`
        Hauteur page : ${document.body.scrollHeight}
        Hauteur affichage : ${innerHeight}
        Scroll Position: ${pageYOffset}`);
})


