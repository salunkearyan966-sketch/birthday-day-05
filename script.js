const garden = document.getElementById("garden");
const flowerCount = document.getElementById("flowerCount");
const messageBox = document.getElementById("messageBox");

let count = 0;

const flowers = [
"🌸",
"🌷",
"🌹",
"🌻",
"💐",
"🌺"
];

function plantFlower(){

count++;

const flower = document.createElement("div");

flower.classList.add("flower");

flower.innerHTML =
flowers[Math.floor(Math.random()*flowers.length)];

garden.appendChild(flower);

flowerCount.innerHTML =
`Flowers Planted : ${count} 🌷`;

updateMessage();

createFloatingItems();

}

function updateMessage(){

if(count === 5){

messageBox.innerHTML =
"5 flowers planted 🌸 Just like these flowers, your smile makes everything brighter ❤️";

}

if(count === 10){

messageBox.innerHTML =
"10 flowers planted 🌷 This little garden is slowly becoming as beautiful as you 🌸";

}

if(count === 15){

messageBox.innerHTML =
"15 flowers planted 🌹 Every flower here is a reminder of how special you are ❤️";

}

if(count === 20){

messageBox.innerHTML =
"Secret Message ❤️ This entire garden is dedicated to Shree 🌸";

}

}

function createFloatingItems(){

const item =
document.createElement("div");

item.classList.add("float-item");

const symbols = [
"❤️",
"🌸",
"✨",
"🦋"
];

item.innerHTML =
symbols[Math.floor(Math.random()*symbols.length)];

item.style.left =
Math.random()*100 + "vw";

item.style.animationDuration =
(Math.random()*3 + 4) + "s";

document.body.appendChild(item);

setTimeout(()=>{
item.remove();
},7000);

}