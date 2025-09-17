const monTitre = document.getElementsByTagName("h1")[0];

monTitre.addEventListener("click", () => {
    let i=5;
    const decompte=setInterval(()=>{
        monTitre.textContent = i;i--;   
        if(i==-1){
            clearInterval(decompte);
            monTitre.textContent="GOGOGOGOGOGO";
        }
    },1000);     
});
