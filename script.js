//your JS code here. If required.
const buttons = document.querySelectorAll(".btn");
const stopButton = document.querySelector(".stop");

let currentAudio = null;

// Play sound
buttons.forEach(button => {
    button.addEventListener("click", () => {
        
        // Stop previous sound if playing
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        const soundName = button.getAttribute("data-sound");
        const audio = new Audio(`sounds/${soundName}.mp3`);

        audio.play();
        currentAudio = audio;
    });
});

// Stop sound
stopButton.addEventListener("click", () => {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
});