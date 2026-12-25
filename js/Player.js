
const chooseRecording = document.getElementById("choose-recording");

chooseRecording.addEventListener("click", function () {
    upload.click();
});
const upload = document.getElementById("audio-upload");
const playButton = document.getElementById("play-button");
const progressBar = document.getElementById("progress-bar");
const volumeControl = document.getElementById("volume-control");

const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");
const currentTimeDisplay = document.getElementById("current-time");
const durationDisplay = document.getElementById("duration");

let audioURL = null;

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Select an audio recording
upload.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (audioURL) {
        URL.revokeObjectURL(audioURL);
    }

    audioURL = URL.createObjectURL(file);
    audio.src = audioURL;

    trackTitle.textContent = file.name.replace(/\.[^/.]+$/, "");
    trackArtist.textContent = "Local test recording";

    audio.load();

    audio.addEventListener("loadedmetadata", function () {
        durationDisplay.textContent = formatTime(audio.duration);
        progressBar.value = 0;
    }, { once: true });

    audio.play()
        .then(() => {
            playButton.textContent = "Ⅱ";
        })
        .catch(() => {
            playButton.textContent = "▶";
        });
});

// Play and pause
playButton.addEventListener("click", function () {
    if (!audio.src) {
        alert("Please choose a recording first.");
        return;
    }

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
});

audio.addEventListener("play", function () {
    playButton.textContent = "Ⅱ";
});

audio.addEventListener("pause", function () {
    playButton.textContent = "▶";
});

// Update progress
audio.addEventListener("timeupdate", function () {
    if (!audio.duration) return;

    progressBar.value =
        (audio.currentTime / audio.duration) * 100;

    currentTimeDisplay.textContent = formatTime(audio.currentTime);
});

progressBar.addEventListener("input", function () {
    if (!audio.duration) return;

    audio.currentTime =
        (Number(this.value) / 100) * audio.duration;
});

// Volume
volumeControl.addEventListener("input", function () {
    audio.volume = Number(this.value);
});

// Song completed
audio.addEventListener("ended", function () {
    playButton.textContent = "▶";
    progressBar.value = 0;
    currentTimeDisplay.textContent = "0:00";
    audio.currentTime = 0;
});
