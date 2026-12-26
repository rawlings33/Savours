
const audio = document.getElementById("audio-element");
const upload = document.getElementById("audio-upload");
const playButton = document.getElementById("play-button");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");

const progressBar = document.getElementById("progress-bar");
const volumeControl = document.getElementById("volume-control");

const trackTitle = document.getElementById("track-title");
const artworkImage = document.getElementById("player-artwork-image");
const artworkPlaceholder = document.getElementById("player-artwork-placeholder");
const currentTimeDisplay = document.getElementById("current-time");
const durationDisplay = document.getElementById("duration");
const catalogue = document.getElementById("catalogue-list");

let songs = [];
let currentSongIndex = -1;

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Display all songs
function displayCatalogue() {
    catalogue.innerHTML = "";

    songs.forEach((song, index) => {
        const songCard = document.createElement("button");
        songCard.type = "button";
        songCard.className = index === currentSongIndex
    ? "catalogue-song active-song"
    : "catalogue-song";

        const artwork = document.createElement("span");
        artwork.className = "catalogue-icon";
        artwork.textContent = "♫";

        const details = document.createElement("span");
        details.className = "catalogue-song-details";

        const title = document.createElement("strong");
        title.textContent = song.name;

        const artist = document.createElement("small");
        artist.textContent = "Local test recording";

        details.append(title, artist);

        const playIcon = document.createElement("span");
        playIcon.className = "catalogue-play";
        playIcon.textContent = index === currentSongIndex ? "Ⅱ" : "▶";

        songCard.append(artwork, details, playIcon);
        catalogue.appendChild(songCard);

        songCard.addEventListener("click", function () {
            playSong(index);
        });
    });
}

// Play a selected song
function playSong(index) {
    if (index < 0 || index >= songs.length) return;

    currentSongIndex = index;

    audio.src = songs[index].url;

audio.play().catch(error => {
    console.error("Playback error:", error);
});

    trackTitle.textContent = songs[index].name;
    trackArtist.textContent = "Local test recording";
    if (songs[index].artwork) {
    artworkImage.src = songs[index].artwork;
    artworkImage.style.display = "block";
    artworkPlaceholder.style.display = "none";
} else {
    artworkImage.style.display = "none";
    artworkPlaceholder.style.display = "block";
    }

    progressBar.value = 0;
    currentTimeDisplay.textContent = "0:00";
    durationDisplay.textContent = "0:00";

    displayCatalogue();

    audio.play().catch(error => {
        console.error("Playback error:", error);
    });
}

// Add recordings
upload.addEventListener("change", function () {
    const files = Array.from(this.files);

    files.forEach(file => {
        if (!file.type.startsWith("audio/")) return;

        songs.push({
            name: file.name.replace(/\.[^/.]+$/, ""),
            url: URL.createObjectURL(file)
        });
    });

    displayCatalogue();
    this.value = "";
});

// Play and pause
playButton.addEventListener("click", function () {
    if (currentSongIndex === -1) {
        alert("Please select a song first.");
        return;
    }

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
});

// Previous song
previousButton.addEventListener("click", function () {
    if (songs.length === 0) return;

    const previousIndex =
        (currentSongIndex - 1 + songs.length) % songs.length;

    playSong(previousIndex);
});

// Next song
nextButton.addEventListener("click", function () {
    if (songs.length === 0) return;

    const nextIndex =
        (currentSongIndex + 1) % songs.length;

    playSong(nextIndex);
});

// Update play button
audio.addEventListener("play", function () {
    playButton.textContent = "Ⅱ";
});

audio.addEventListener("pause", function () {
    playButton.textContent = "▶";
});

// Song duration
audio.addEventListener("loadedmetadata", function () {
    durationDisplay.textContent = formatTime(audio.duration);
});

// Playback progress
audio.addEventListener("timeupdate", function () {
    if (!audio.duration) return;

    progressBar.value =
        (audio.currentTime / audio.duration) * 100;

    currentTimeDisplay.textContent = formatTime(audio.currentTime);
});

// Seek through a song
progressBar.addEventListener("input", function () {
    if (!audio.duration) return;

    audio.currentTime =
        (Number(this.value) / 100) * audio.duration;
});

// Volume
volumeControl.addEventListener("input", function () {
    audio.volume = Number(this.value);
});

// Automatically play the next song when one ends
audio.addEventListener("ended", function () {
    if (songs.length > 0) {
        const nextIndex =
            (currentSongIndex + 1) % songs.length;

        playSong(nextIndex);
    }
});

// FULL SCREEN NOW PLAYING CONNECTION

const nowPlayingScreen = document.getElementById("now-playing-screen");
const closeNowPlaying = document.getElementById("close-now-playing");

const fullTrackTitle = document.getElementById("full-track-title");
const fullTrackArtist = document.getElementById("full-track-artist");

const fullPlayButton = document.getElementById("full-play-button");
const fullPreviousButton = document.getElementById("full-previous-button");
const fullNextButton = document.getElementById("full-next-button");

const fullProgressBar = document.getElementById("full-progress-bar");
const fullCurrentTime = document.getElementById("full-current-time");
const fullDuration = document.getElementById("full-duration");

const fullFavouriteButton = document.getElementById("full-favourite-button");

// Open the full player by tapping the mini-player artwork or song details
const miniArtwork = document.querySelector(".player-artwork");
const miniTrack = document.querySelector(".player-track");

function openNowPlaying() {
    if (currentSongIndex === -1) return;

    nowPlayingScreen.hidden = false;
}

miniArtwork.addEventListener("click", openNowPlaying);
miniTrack.addEventListener("click", openNowPlaying);

// Close the full player
closeNowPlaying.addEventListener("click", function () {
    nowPlayingScreen.hidden = true;
});

// Update song information
audio.addEventListener("loadedmetadata", function () {
    if (currentSongIndex === -1) return;

    fullTrackTitle.textContent = songs[currentSongIndex].name;
    fullTrackArtist.textContent = "Savours Choir";

    fullDuration.textContent = formatTime(audio.duration);
});

// Full screen play and pause
fullPlayButton.addEventListener("click", function () {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
});

// Keep both play buttons synchronized
audio.addEventListener("play", function () {
    fullPlayButton.textContent = "Ⅱ";
});

audio.addEventListener("pause", function () {
    fullPlayButton.textContent = "▶";
});

// Previous and next controls
fullPreviousButton.addEventListener("click", function () {
    previousButton.click();
});

fullNextButton.addEventListener("click", function () {
    nextButton.click();
});

// Synchronize the full screen progress bar
audio.addEventListener("timeupdate", function () {
    if (!audio.duration) return;

    fullProgressBar.value =
        (audio.currentTime / audio.duration) * 100;

    fullCurrentTime.textContent = formatTime(audio.currentTime);
});

// Allow seeking from the full screen
fullProgressBar.addEventListener("input", function () {
    if (!audio.duration) return;

    audio.currentTime =
        (Number(this.value) / 100) * audio.duration;
});

// Favourite button
let isFavourite = false;

fullFavouriteButton.addEventListener("click", function () {
    isFavourite = !isFavourite;

    fullFavouriteButton.textContent = isFavourite ? "♥" : "♡";
});
