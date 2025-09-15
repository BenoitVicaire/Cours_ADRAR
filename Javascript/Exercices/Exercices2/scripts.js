addEventListener("click", function(unEvent) {
    const monImg=this.document.createElement("img");
    const taille = 44;
    monImg.setAttribute("src",`https://www.placecats.com/millie_neo/${taille}/${taille}/`);
    monImg.style.position = "absolute"
    monImg.style.left = unEvent.x -taille/2+ "px";
    monImg.style.top = unEvent.y -taille/2+ "px";
    console.log(unEvent.x,unEvent.y);
    document.body.appendChild(monImg);
});