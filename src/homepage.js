export function build(){
const content=document.getElementById("content");

const header=document.createElement("h1");
header.innerHTML="Welcome to my Restaurant";
const tag=document.createElement("h1");
tag.innerHTML="Enjoy our food!";

content.appendChild(header);
content.appendChild(tag);
}