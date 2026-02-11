const songs = [
  { title: "Sorry", artist: "Justin Bieber", src: "music/sorry.mp3" },
  { title: "Company", artist: "Justin Bieber", src: "music/2.mp3" },
  { title: "Stay", artist: "Justin Bieber", src: "music/stay.mp3" },
  { title: "Never Let You GO", artist: "Justin Bieber", src: "music/4.mp3" }
];

let index = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlistUI = document.getElementById("playlist");
const playBtn = document.getElementById("playBtn");
const disc = document.getElementById("disc");

audio.preload = "metadata";

function loadSong(i){
  title.textContent = songs[i].title;
  artist.textContent = songs[i].artist;
  audio.src = songs[i].src;

  document.querySelectorAll("#playlist li")
    .forEach(li => li.classList.remove("active"));

  playlistUI.children[i].classList.add("active");
}

function playPause(){
  if(audio.paused){
    audio.play();
    playBtn.innerText = "⏸";
    disc.classList.add("spin");
    playBtn.classList.add("playing");
  } else {
    audio.pause();
    playBtn.innerText = "▶";
    disc.classList.remove("spin");
    playBtn.classList.remove("playing");
  }
}

function nextSong(){
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.innerText = "⏸";
  disc.classList.add("spin");
}

function prevSong(){
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.innerText = "⏸";
  disc.classList.add("spin");
}

function shuffle(){
  index = Math.floor(Math.random() * songs.length);
  loadSong(index);
  audio.play();
  playBtn.innerText = "⏸";
  disc.classList.add("spin");
}

audio.addEventListener("timeupdate", ()=>{
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
  document.getElementById("current").textContent = format(audio.currentTime);
  document.getElementById("duration").textContent = format(audio.duration);
});

progress.addEventListener("input", ()=>{
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", ()=>{
  audio.volume = volume.value;
});
volume.value = 0.7;

audio.addEventListener("ended", nextSong);

songs.forEach((s,i)=>{
  const li = document.createElement("li");
  li.textContent = `${s.title} - ${s.artist}`;
  li.onclick = ()=>{
    index = i;
    loadSong(index);
    audio.play();
    playBtn.innerText = "⏸";
    disc.classList.add("spin");
  };
  playlistUI.appendChild(li);
});

document.addEventListener("keydown",(e)=>{
  if(e.code === "Space"){
    e.preventDefault();
    playPause();
  }
});

function format(sec){
  if(isNaN(sec)) return "0:00";
  const m = Math.floor(sec/60);
  const s = Math.floor(sec%60).toString().padStart(2,"0");
  return `${m}:${s}`;
}

loadSong(index);
