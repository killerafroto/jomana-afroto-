
const message = ` عايز اقولك اني بحبك اوي ونتي كل حاجة ف دنيتي انتي الوحيدة اللي حبيتها وحبيت وجودها جمبي انا بحب كل حاجة فيكي بحب شكلك وبحب ضحكتك وهزارك وكل تفاصيلك بحبها عشت معاكي حاجات كتير محدش هيفهمها غيرنا انا مش برتاح غير معاكي وعارف اني ساعات بزعلك مني بس عشان بكون خايف عليكي انا بخاف عليكي اكتر ما بخاف على نفسي انتي تربيتي وبتكبري قدام عيني ومبسوط اكن بنتي الي بتكبر قدامي يمكن مش بتحسي ب الحب دا عشان مش بقول كلام حب بس كل أفعالي بتقول اني محبتش غيرك انتي الناس بلنسبالي ربنا يخليكي ليا ينور عيني ❤🌍`;

let i = 0;

function typeWriter(){
if(i < message.length){
document.getElementById("typing").innerHTML += message.charAt(i);
i++;
setTimeout(typeWriter,40);
}else{
document.querySelector(".next-btn").style.display = "block";
}
}

function checkPassword(){
const password = document.getElementById("password").value;

if(password === "jomana"){
document.getElementById("music").play();
document.getElementById("page1").classList.add("hidden");
document.getElementById("page2").classList.remove("hidden");
typeWriter();
}else{
alert("Wrong Password");
}
}

function showStory(){
document.getElementById("page2").classList.add("hidden");
document.getElementById("page3").classList.remove("hidden");
window.scrollTo({ top: 0, behavior: "smooth" });
document.body.scrollTop = 0;
document.documentElement.scrollTop = 0;
}

function updateTimer(){

const startDate = new Date("2024-03-16T00:00:00");
const now = new Date();
const diff = now - startDate;

const days = Math.floor(diff / (1000*60*60*24));
const hours = Math.floor((diff / (1000*60*60)) % 24);
const minutes = Math.floor((diff / (1000*60)) % 60);
const seconds = Math.floor((diff / 1000) % 60);

document.getElementById("days").innerText = days;
document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;
document.getElementById("seconds").innerText = seconds;
}

setInterval(updateTimer,1000);
updateTimer();

const floats = document.getElementById("floats");

setInterval(()=>{
const heart = document.createElement("div");

heart.className = "float";
heart.innerText = ["💗","💕","❤️","💖"][Math.floor(Math.random()*4)];

heart.style.left = Math.random()*100 + "vw";
heart.style.animationDuration = (14 + Math.random()*8) + "s";

floats.appendChild(heart);

setTimeout(()=>{
heart.remove();
},14000);

},2200);

function createHeart(x,y){

const heart = document.createElement("div");

heart.className = "pop-heart";
heart.innerText = "💗";

heart.style.left = x + "px";
heart.style.top = y + "px";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},1000);

}

const image = document.getElementById("mainImage");

image.addEventListener("dblclick",(e)=>{
createHeart(e.clientX,e.clientY);
});

image.addEventListener("click",(e)=>{
createHeart(e.clientX,e.clientY);
});
