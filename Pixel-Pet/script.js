// PET STATS
let hunger = 50;
let happiness = 50;
let sleepiness = 50;

// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");

const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");
const sleepinessDisplay = document.getElementById("sleepiness");

// UPDATE THE GAME DISPLAY
function updatePet() {
    hunger = Math.max(0, Math.min(100, hunger));
    happiness = Math.max(0, Math.min(100, happiness));
    sleepiness = Math.max(0, Math.min(100, sleepiness));

    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
    sleepinessDisplay.textContent = sleepiness;
    if (hunger === 0) {
        petFace.textContent = "(；ω；)";
    }
}

// FEED YOUR PET
function feedPet() {
    hunger -= 10;
    petFace.textContent = "(ᵔᴥᵔ)";
    petMessage.textContent = "Mochi has been fed. Yum!";
    updatePet();
}

// PLAY WITH YOUR PET
function playPet() {
    hunger += 5;
    happiness += 10;
    petFace.textContent = "(✧ω✧)";
    petMessage.textContent = "Mochi loved playing with you!";
    updatePet();
}

// GIVE YOUR PET LOVE
function lovePet() {
    happiness += 10;
    petFace.textContent = "(♥ω♥)";
    petMessage.textContent = "Mochi feels your love!";
    updatePet();
}

// YOUR PET TO SLEEP
function sleepPet() {
    sleepiness += 10;
    petFace.textContent = "(-ω-) zzZ";
    petMessage.textContent = "Mochi is sleeping!";
    updatePet();
}


// CONNECT BUTTONS TO FUNCTIONS

document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);
document.getElementById("sleepBtn").addEventListener("click", sleepPet);

// DECREASE FOOD and LOVE OVER TIME
setInterval(function () {
    hunger += 1;
    if (hunger >= 70) {
        happiness -= 1;
    }
    updatePet();
}, 1000);

// START THE GAME
updatePet();