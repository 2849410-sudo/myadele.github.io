
const audioPlayer = document.getElementById('audioPlayer');
const playPauseButton = document.getElementById('playPauseButton');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const progressBarFilled = document.getElementById('progressBarFilled');
const currentTimeText = document.getElementById('currentTime');
const durationTimeText = document.getElementById('durationTime');


playPauseButton.addEventListener('click', () => {

    if (audioPlayer.paused) {
        audioPlayer.play(); 
        playPauseButton.textContent = '❚❚'; 
    } else {
        audioPlayer.pause(); 
        playPauseButton.textContent = '▶'; 
    }
});


audioPlayer.addEventListener('timeupdate', () => {
    const currentTime = audioPlayer.currentTime;
    const duration = audioPlayer.duration;


    const progress = (currentTime / duration) * 100;
    progressBarFilled.style.width = progress + '%';

   
    currentTimeText.textContent = formatTime(currentTime);
    durationTimeText.textContent = formatTime(duration);
});


function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
}


prevButton.addEventListener('click', () => {
    
    alert("Previous button clicked");
});


nextButton.addEventListener('click', () => {
 
    alert("Next button clicked");
});

audioPlayer.addEventListener('ended', () => {
    playPauseButton.textContent = '▶'; 
});