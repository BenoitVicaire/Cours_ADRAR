

const form = document.querySelector("form");
let i=2;
// form.addEventListener("click",function(event){
    
//     event.preventDefault();
//     console.log("noReset")
//     form.reset()
//     const clone = document.createElement("form");
//     const input = document.createElement("input");
//     input.type = "text";
//     input.placeholder=`Votre ${i}em nom est?`;

//     const button = document.createElement("button");
//     button.type="submit";
//     button.textContent="Connexion";

//     clone.appendChild(input);
//     clone.appendChild(button);

//     document.body.appendChild(clone);
    
//     i++;
// })

function createForm(){
    const clone = document.createElement("form");
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder=`Votre ${i}em nom est?`;

    const button = document.createElement("button");
    button.type="submit";
    button.textContent="Connexion";

    clone.appendChild(input);
    clone.appendChild(button);

    clone.addEventListener("submit",function(event){
        event.preventDefault();
        console.log("noReset");
        clone.reset();

        const newForm = createForm();
        document.body.appendChild(newForm);

        i++;
    });
    return clone;
}
const firstForm = document.querySelector("form");

firstForm.addEventListener("submit",function(event){
    event.preventDefault();
    console.log("noReset");
    firstForm.reset();

    const newForm= createForm();
    document.body.appendChild(newForm);
    i++;
});