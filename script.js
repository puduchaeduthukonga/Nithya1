const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const showBox = document.getElementById("showBox");

function moveBtn(){
  noBtn.style.position="absolute";
  noBtn.style.left=Math.random()*80+"%";
  noBtn.style.top=Math.random()*70+"%";
}

noBtn.addEventListener("mouseover", moveBtn);
noBtn.addEventListener("touchstart", moveBtn);

yesBtn.onclick = () => {
  showBox.classList.remove("hidden");

  document.querySelectorAll(".tile").forEach(v=>{
    v.src="proposal.mp4";
    v.muted=true;
    v.loop=true;
    v.play();
  });
};
