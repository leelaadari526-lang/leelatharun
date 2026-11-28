const weddingDate = new Date("2026-12-30T16:00:00+05:30");
function updateCountdown(){
  const now = new Date();
  let diff = Math.max(0, weddingDate - now);
  const units = [
    ["days", Math.floor(diff/86400000)],
    ["hours", Math.floor(diff/3600000)%24],
    ["minutes", Math.floor(diff/60000)%60],
    ["seconds", Math.floor(diff/1000)%60]
  ];
  units.forEach(([id,val]) => document.getElementById(id).textContent = String(val).padStart(2,"0"));
}
updateCountdown(); setInterval(updateCountdown,1000);

const petals = document.querySelector(".petals");
function makePetal(){
  const p=document.createElement("i"); p.className="petal";
  p.style.left=Math.random()*100+"vw";
  p.style.setProperty("--drift",(Math.random()*180-90)+"px");
  p.style.animationDuration=(7+Math.random()*7)+"s";
  p.style.opacity=(.25+Math.random()*.45);
  p.style.transform=`scale(${.6+Math.random()*.8})`;
  petals.appendChild(p); setTimeout(()=>p.remove(),15000);
}
for(let i=0;i<12;i++) setTimeout(makePetal,i*450);
setInterval(makePetal,850);

document.getElementById("shareBtn").addEventListener("click",async()=>{
  const data={title:"Leela & Tharun | Wedding Invitation",text:"Join us to celebrate Leela Kumari & Tharun Babu on 30 December 2026 in Kancharapalem.",url:location.href};
  if(navigator.share){try{await navigator.share(data)}catch(e){}}
  else {try{await navigator.clipboard.writeText(location.href);alert("Invitation link copied!")}catch(e){alert("Copy this page link to share the invitation.")}}
});

// Music is intentionally opt-in. Add your licensed instrumental as assets/music/romantic-instrumental.mp3.
const musicButton=document.getElementById("musicToggle");
let audio=null, playing=false;
musicButton.addEventListener("click",()=>{
  if(!audio){audio=new Audio("assets/music/romantic-instrumental.mp3");audio.loop=true;audio.volume=.45}
  if(!playing){
    audio.play().then(()=>{playing=true;musicButton.setAttribute("aria-pressed","true");musicButton.innerHTML="Ⅱ <span>Pause</span>"}).catch(()=>alert("Add your instrumental MP3 at assets/music/romantic-instrumental.mp3 to enable music."));
  }else{audio.pause();playing=false;musicButton.setAttribute("aria-pressed","false");musicButton.innerHTML="♫ <span>Music</span>"}
});