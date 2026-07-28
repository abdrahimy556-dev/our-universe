// ❤️ Love Letters
const letters = [
`❤️ If you're reading this because you're sad...

I wish I could be there beside you right now.

Until I can, remember this:

You are loved.
You are enough.
And I will always believe in you.`,

`❤️ If you miss me...

I'm probably missing you too.

Every second apart is another second closer to seeing you again.`,

`😊 If you need a smile...

Remember every stupid joke we've laughed at.

If you're smiling now...

Mission accomplished ❤️`,

`🌙 If you can't sleep...

Close your eyes.

Imagine we're looking at the same sky.

No matter the distance...

We're under the same stars. ❤️`
];

function showLetter(index){

const box=document.getElementById("letterBox");

box.style.display="block";

box.innerHTML=letters[index];

box.scrollIntoView({
behavior:"smooth"
});

}

// 🎵 Music
const song=document.getElementById("song");
const musicBtn=document.getElementById("musicBtn");

function toggleSong(){

if(song.paused){

song.play();

musicBtn.innerHTML="⏸ Pause";

}else{

song.pause();

musicBtn.innerHTML="▶ Play Our Song";

}

}

// ⏳ Countdown
const meetDate=new Date("2024-05-01T00:00:00");

function updateCountdown(){

const now=new Date();

const diff=meetDate-now;

const days=Math.max(0,Math.floor(diff/(1000*60*60*24)));

document.getElementById("days").innerHTML=
days+" Days ❤️";

}

updateCountdown();

setInterval(updateCountdown,1000);

// ❤️ Hearts
document.addEventListener("click",function(e){

if(e.target.tagName==="BUTTON") return;

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";
heart.style.left=e.clientX+"px";
heart.style.top=e.clientY+"px";
heart.style.pointerEvents="none";
heart.style.fontSize="22px";
heart.style.animation="heartFloat 2s forwards";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},2000);

});

// Add animation dynamically
const style=document.createElement("style");

style.innerHTML=`
@keyframes heartFloat{

0%{

opacity:1;
transform:translate(-50%,-50%) scale(1);

}

100%{

opacity:0;
transform:translate(-50%,-180px) scale(2);

}

}
`;

document.head.appendChild(style);

// 📸 Image popup
document.querySelectorAll(".gallery img").forEach(img=>{

img.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";
overlay.style.inset="0";
overlay.style.background="rgba(0,0,0,.92)";
overlay.style.display="flex";
overlay.style.justifyContent="center";
overlay.style.alignItems="center";
overlay.style.zIndex="99999";

const image=document.createElement("img");

image.src=img.src;

image.style.maxWidth="90%";
image.style.maxHeight="90%";
image.style.borderRadius="20px";
image.style.boxShadow="0 0 40px hotpink";

overlay.appendChild(image);

overlay.onclick=()=>overlay.remove();

document.body.appendChild(overlay);

});

});