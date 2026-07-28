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

// ❤️ Together Since

const startDate = new Date("2023-12-08T00:00:00");

function updateCountdown(){

const now = new Date();

let years = now.getFullYear() - startDate.getFullYear();
let months = now.getMonth() - startDate.getMonth();
let days = now.getDate() - startDate.getDate();

if(days < 0){

months--;

const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
days += previousMonth.getDate();

}

if(months < 0){

years--;
months += 12;

}

document.getElementById("days").innerHTML = `
<div style="font-size:55px;font-weight:bold;color:#ff8ac9;">
${years} Year${years!==1?'s':''}
</div>

<div style="font-size:42px;margin-top:10px;">
${months} Month${months!==1?'s':''}
</div>

<div style="font-size:34px;margin-top:10px;">
${days} Day${days!==1?'s':''}
</div>

<p style="margin-top:25px;font-size:22px;color:#ffd6ea;">
Every single one has been worth it. ❤️
</p>
`;

}

updateCountdown();

setInterval(updateCountdown,60000);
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

});// 🌌 PLANETS

function openPlanet(name){

const viewer=document.getElementById("planetViewer");

const title=document.getElementById("planetTitle");

const text=document.getElementById("planetText");

viewer.style.display="flex";

if(name==="memories"){

title.innerHTML="🪐 Planet of Memories";

text.innerHTML=`

<h2>The Nights That Felt Like Home</h2>

<p>
There are nights I wish I could relive forever.
Not because anything extraordinary happened...
but because being with you somehow made everything feel peaceful.

You became the place where my heart finally felt at home.

And I hope one day...
home won't be a screen anymore.
It'll be right beside me.
</p>

<hr>

<h2>The Day I Realized</h2>

<p>
Love didn't arrive all at once.

It happened quietly.

The way every good day felt incomplete until I shared it with you.

That's when I realized...

Maybe we belonged to each other all along.
</p>

<hr>

<h2>The Night We Became Even Closer</h2>

<p>
That night wasn't unforgettable because of one moment.

It was unforgettable because I felt closer to you than ever before.

That's the part I'll always carry with me.
</p>

`;

}

else if(name==="us"){

title.innerHTML="❤️ Planet of Us";

text.innerHTML=`

<p>

Thank you...

for loving me.

Thank you for making me feel safe enough to be myself.

That means more than words can explain.

I promise I'll always keep trying

to protect your inner peace.

Because your happiness

will always matter to me.

❤️

</p>

`;

}

else if(name==="wish"){

title.innerHTML="🌙 Moon of Wishes";

text.innerHTML=`

<p>

I wish one day...

the only distance between us...

is the space between our pillows.

I wish our goodbyes

become good mornings.

Until then...

I'll keep choosing you.

❤️

</p>

`;

}

else{

title.innerHTML="⭐ Galaxy";

text.innerHTML=`

<h2>Constellation of Hope</h2>

<p>

Even when we're apart...

we're still under the same sky.

And somehow...

that makes the distance feel smaller.

</p>

<hr>

<h2>Constellation of Destiny</h2>

<p>

Out of billions of people...

life somehow brought us together.

And I'll forever be grateful for that.

❤️

</p>

`;

}

}

function closePlanet(){

document.getElementById("planetViewer").style.display="none";

}// ✨ Floating Stars

setInterval(()=>{

const star=document.createElement("div");

star.innerHTML="✦";

star.style.position="fixed";

star.style.left=Math.random()*window.innerWidth+"px";

star.style.top="-30px";

star.style.color="white";

star.style.opacity=Math.random();

star.style.fontSize=(10+Math.random()*18)+"px";

star.style.pointerEvents="none";

star.style.zIndex="999";

star.style.transition="transform 8s linear, opacity 8s";

document.body.appendChild(star);

setTimeout(()=>{

star.style.transform="translateY("+(window.innerHeight+100)+"px)";

star.style.opacity="0";

},100);

setTimeout(()=>{

star.remove();

},8000);

},700);setInterval(()=>{

const star=document.createElement("div");

star.style.position="fixed";
star.style.left="-150px";
star.style.top=Math.random()*300+"px";

star.style.width="140px";
star.style.height="2px";

star.style.background="linear-gradient(to right,white,transparent)";

star.style.transform="rotate(-20deg)";

star.style.zIndex="999";

star.style.pointerEvents="none";

document.body.appendChild(star);

star.animate([

{transform:"translateX(0) translateY(0) rotate(-20deg)",opacity:1},

{transform:"translateX("+(window.innerWidth+300)+"px) translateY(220px) rotate(-20deg)",opacity:0}

],{

duration:1800

});

setTimeout(()=>star.remove(),1800);

},10000);