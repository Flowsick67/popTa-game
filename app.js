function showFloat(event) {
    const floatingCat = document.createElement("img");

    floatingCat.setAttribute("src", "./Cat.png");
    floatingCat.className = "floating-cat";

    floatingCat.style.left = event.clientX + "px";
    floatingCat.style.top = event.clientY + "px";

    document.body.appendChild(floatingCat);

    floatingCat.addEventListener("animationend", () => {
        floatingCat.remove();
    });
}
var point = 0;
var pic = 0;

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let popAudioCtx = null;
let popBuffer = null;

async function loadPopBuffer() {
  if (!AudioCtx || popBuffer) return;
  try {
    popAudioCtx = popAudioCtx || new AudioCtx();
    const res = await fetch("pop.mp3.mp3");
    const arr = await res.arrayBuffer();
    popBuffer = await popAudioCtx.decodeAudioData(arr);
  } catch (_) {}
}
loadPopBuffer();

function pop(event) {
    showFloat(event);
    shakeCharacter();
    point= point + 1;
    changePic();
    document.getElementById("point").innerHTML = point;
    checkGoodBoyMilestone(point);
    if (popAudioCtx && popBuffer) {
  if (popAudioCtx.state === "suspended") popAudioCtx.resume().catch(() => {});
  const src = popAudioCtx.createBufferSource();
  src.buffer = popBuffer;
  src.connect(popAudioCtx.destination);
  src.start(0);
} else {
  loadPopBuffer();
  const sound = document.getElementById("popSound");
  if (sound) {
    const sfx = sound.cloneNode(true);
    sfx.currentTime = 0;
    sfx.play().catch(() => {});
  }
}

}

function changePic() {
    if(pic ==0) {
        pic=1;
        document.querySelector("#pic img").src = "Ta open.png";
    }else {
        pic=0;
        document.querySelector("#pic img").src = "Ta close .png";
    }
}
function shakeCharacter() {
    const character = document.querySelector("#pic img");

    if (!character) return;

    character.animate([
        { transform: "translateX(0) rotate(0deg)" },
        { transform: "translateX(-3px) rotate(-2deg)" },
        { transform: "translateX(3px) rotate(2deg)" },
        { transform: "translateX(-2px) rotate(-1deg)" },
        { transform: "translateX(0) rotate(0deg)" }
    ], {
        duration: 250,
        easing: "ease-in-out"
    });
}
const floatingArea = document.getElementById("floating-area");
const images = [
    "Dog.png",
    "Foot.png",
    "Skeleton .png",
];
for (let i = 0; i < 18; i++) {
    const img = document.createElement("img");

    img.src = images[i % 3];
    img.className = "float-img";

    img.style.left = Math.random() * 90 + "%";
    img.style.top = Math.random() * 85 + "%";

    const size = 130 + Math.random() * 35;
    img.style.width = size + "px";
    img.style.height = size + "px";

    img.style.animationDuration =
        (2 + Math.random() * 3) + "s";

    img.style.animationDelay =
        (Math.random() * 3) + "s";

    floatingArea.appendChild(img);
}
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicBusy = false;

musicBtn.addEventListener("click", async (event) => {
    event.stopPropagation();

    if (musicBusy) return;

    musicBusy = true;

    try {
        if (music.paused) {
            await music.play();
            musicBtn.textContent = "♫";
            musicBtn.classList.add("playing");
        } else {
            music.pause();
            musicBtn.textContent = "♫";
            musicBtn.classList.remove("playing");
        }
    } catch (error) {
        alert("เล่นเพลงไม่ได้: " + error.message);
    } finally {
        musicBusy = false;
    }
});
const GOOD_BOY_MILESTONES = [100, 1000, 10000];
const shownGoodBoy = new Set();
let goodBoyTimer = null;

function showGoodBoyPopup() {
  const popup = document.getElementById("goodBoyPopup");
  if (!popup) return;
  clearTimeout(goodBoyTimer);
  popup.classList.remove("show");
  void popup.offsetWidth;
  popup.classList.add("show");
  goodBoyTimer = setTimeout(() => {
    popup.classList.remove("show");
  }, 2500);
}

function checkGoodBoyMilestone(currentPoint) {
  for (const milestone of GOOD_BOY_MILESTONES) {
    if (currentPoint >= milestone && !shownGoodBoy.has(milestone)) {
      shownGoodBoy.add(milestone);
      showGoodBoyPopup();
      break;
    }
  }
}
