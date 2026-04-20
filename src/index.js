// src/index.js
import "./styles.css";
import { greeting } from "./greeting.js";
import { build } from "./homepage.js";
import { loadContact } from "./contact.js";
import { loadMenu } from "./menu.js";
console.log(greeting);
// src/index.js
const content=document.getElementById("content");
const button=document.querySelectorAll("button");
for(let x=0;x<=2;x++){
    
    button[x].addEventListener("click", function(){
        if(x==0){
            content.innerHTML="";
            build();
        }
        if (x==1){
            content.innerHTML=""
            loadMenu();
        }

        if(x==2){
            content.innerHTML=""
            loadContact();
        }
    

    });
}
import odinImage from "./odin.png";

const image = document.createElement("img");
image.src = odinImage;

document.body.appendChild(image);

console.log("hELLO RATHALOS")

build();
