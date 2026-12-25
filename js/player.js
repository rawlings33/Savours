
const audio = document.getElementById("audio-element");
const upload = document.getElementById("audio-upload");
const playButton = document.getElementById("play-button");
const progressBar = document.getElementById("progress-bar");
const volumeControl = document.getElementById("volume-control");

const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");
const currentTimeDisplay = document.getElementById("current-time");
const durationDisplay = document.getElementById("duration");
const catalogue = document.getElementById("catalogue-list");

let audioURL = null;

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Add a recording to the catalogue
function addSongToCatalogue(file) {
    if (audioURL) {
        URL.revokeObjectURL(audioURL);
    }

    audioURL = URL.createObjectURL(file);

    const songName = file.name.replace(/\.[^/.]+$/, "");

    catalogue.innerHTML = "";

    const songCard = document.createElement("button");
    songCard.type = "button";
    songCard.className = "catalogue-song";

    const artwork = document.createElement("span");
    artwork.className = "catalogue-icon";
    artwork.textContent = "♫";

    const details = document.createElement("span");
    details.className = "catalogue-song-details";

    const title = document.createElement("strong");
    title.textContent = songName;

    const artist = document.createElement("small");
    artist.textContent = "Local test recording";

    details.append(title, artist);

    const playIcon = document.createElement("span");
    playIcon.className = "catalogue-play";
    playIcon.textContent = "▶";

    songCard.append(artwork, details, playIcon);
    catalogue.appendChild(songCard);

    songCard.addEventListener("click", function () {
        audio.src = audioURL;
        audio.load();

        trackTitle.textContent = songName;
        trackArtist.textContent = "Local test recording";

        audio.play().catch(error => {
            console.error("Playback error:", error);
        });
    });
}

// Select a recording
upload.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("audio/")) {
        alert("Please select an audio recording.");
        return;
    }

    addSongToCatalogue(file);
});

// Play and pause
playButton.addEventListener("click", function () {
    if (!audio.src) {
        alert("Please select a song from the catalogue first.");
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

// Load song duration
audio.addEventListener("loadedmetadata", function () {
    durationDisplay.textContent = formatTime(audio.duration);
});

// Update progress
audio.addEventListener("timeupdate", function () {
    if (!audio.duration) return;

    progressBar.value =
        (audio.currentTime / audio.duration) * 100;

    currentTimeDisplay.textContent = formatTime(audio.currentTime);
});

// Seek through recording
progressBar.addEventListener("input", function () {
    if (!audio.duration) return;

    audio.currentTime =
        (Number(this.value) / 100) * audio.duration;
});

// Volume control
volumeControl.addEventListener("input", function () {
    audio.volume = Number(this.value);
});

// Reset when song ends
audio.addEventListener("ended", function () {
    playButton.textContent = "▶";
    progressBar.value = 0;
    currentTimeDisplay.textContent = "0:00";
});
