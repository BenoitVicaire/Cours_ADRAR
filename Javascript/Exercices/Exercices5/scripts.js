const monTitre=document.getElementsByTagName("h1")[0];

setTimeout(()=>{
    monTitre.style.opacity="1";
    monTitre.style.backgroundColor="chartreuse";
    monTitre.innerText="bonjour"
    
},1000);