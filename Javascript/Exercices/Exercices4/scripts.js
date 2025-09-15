const hair= {
    black : {
        0 : "asset/img/hair-black-1.png",
        1 : "asset/img/hair-black-2.png",
        2 : "asset/img/hair-black-3.png"
    },
    blond : {
        0 : "asset/img/hair-blond-1.png",
        1 : "asset/img/hair-blond-2.png",
        2 : "asset/img/hair-blond-3.png",
    },
    turquoise : {
        0 : "asset/img/hair-turquoise-1.png",
        1 : "asset/img/hair-turquoise-2.png",
        2 : "asset/img/hair-turquoise-3.png"
    }

}

let current_hair_color="black";

const black_hair_button= document.getElementById("black");
black_hair_button.addEventListener("click",function(){
    current_hair_color="black";
    img.setAttribute("src",hair[current_hair_color][hair_style])
})
const blond_hair_button= document.getElementById("blond");
blond_hair_button.addEventListener("click",function(){
    current_hair_color="blond";
    img.setAttribute("src",hair[current_hair_color][hair_style])
})
const turquoise_hair_button= document.getElementById("turquoise");
turquoise_hair_button.addEventListener("click",function(){
    current_hair_color="turquoise";
    img.setAttribute("src",hair[current_hair_color][hair_style])
})

let hair_style=1;
const left_arrow_button= document.getElementById("left");
left_arrow_button.addEventListener("click",function(){
    if (hair_style!=0){
        hair_style-=1;
        img.setAttribute("src",hair[current_hair_color][hair_style]) 
    }
    if (hair_style==0){
        left_arrow_button.style.opacity="0.5";
    }else {
        left_arrow_button.style.opacity="1";
    }
    if (hair_style<2){
        right_arrow_button.style.opacity="1";
    }
    
})
const right_arrow_button= document.getElementById("right");
const img = document.getElementById("hair_img")
right_arrow_button.addEventListener("click",function(){
    if (hair_style!=2){
        hair_style+=1;
        // document.getElementById("hair_img").src =`${hair.current_hair_color[hair_style]}`
        img.setAttribute("src",hair[current_hair_color][hair_style])
        
    }
    if (hair_style==2){
        right_arrow_button.style.opacity="0.5";
    }else {
        right_arrow_button.style.opacity="1";
    }
    if (hair_style>0){
        left_arrow_button.style.opacity="1";
    }
    
})

