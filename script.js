console.log("Welcome to Spotify");

let songIndex = 0;

let songs = [
    {
        songName: "Saiyarra_Title Song",
        filePath: "songs/Saiyarra.mp3",
        coverPath: "covers/Saiyarra.jpg",
        videoPath: "videos/Saiyaara Title Song _ Ahaan Panday_ Aneet Padda _ Tanishk Bagchi_ Faheem A_ Arslan N _ Irshad Kamil(720P_HD).mp4"
    },
    {
        songName: "Saiyarra_Reprise Title Song",
        filePath: "songs/Saiyarra_Reprise.mp3",
        coverPath: "covers/Saiyarra_Reprise.webp",
        videoPath: "videos/Saiyaara Reprise - Female _ Full Song _ Ahaan_ Aneet _ Tanishk_ Faheem_ Arslan _ Shreya _ Irshad(720P_HD).mp4"
    },
    {
        songName: "Humsafar Saiyarra",
        filePath: "songs/Humsafar.mp3",
        coverPath: "covers/Humsafar.jpg",
        videoPath: "videos/Lyrical _ Humsafar Song _ Saiyaara _ Ahaan_ Aneet _ Sachet Tandon_ Parampara Tandon_ Irshad Kamil(720P_HD).mp4"
    },
    {
        songName: "Dhun Title Song",
        filePath: "songs/Dhun.mp3",
        coverPath: "covers/Dhun.jpg",
        videoPath: "videos/Lyrical _ Dhun Song _ Saiyaara _ Ahaan Panday_ Aneet Padda _ Mithoon _ Arijit Singh(720P_HD).mp4"
    },
    {
        songName: "Barbaad Saiyarra",
        filePath: "songs/Barbaad.mp3",
        coverPath: "covers/Barbaad.jpg",
        videoPath: "videos/Lyrical _ Barbaad Song _ Saiyaara _ Ahaan Panday_ Aneet Padda _ The Rish _ Jubin Nautiyal(720P_HD).mp4"
    },
];

let audioElement = new Audio(songs[songIndex].filePath);
let bgVideo = document.getElementById('bgVideo');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');

function updateBackgroundVideo(){
    if(bgVideo){
        console.log('updating background video to', songs[songIndex].videoPath);
        bgVideo.src = songs[songIndex].videoPath;
        bgVideo.load();
        bgVideo.currentTime = 0;
        if(!audioElement.paused){
            bgVideo.play();
        }
    }
}

if(bgVideo){
    bgVideo.addEventListener('error', e=>{
        console.error('background video error', e, bgVideo.error);
    });
    bgVideo.addEventListener('loadedmetadata', ()=>{
        console.log('bgVideo metadata loaded, duration', bgVideo.duration);
    });
}

audioElement.addEventListener('play', ()=>{
    if(bgVideo){
        bgVideo.play();
    }
});
audioElement.addEventListener('pause', ()=>{
    if(bgVideo){
        bgVideo.pause();
    }
});
audioElement.addEventListener('ended', ()=>{
    if(bgVideo){
        bgVideo.pause();
    }
});
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

masterSongName.innerText = songs[songIndex].songName;
updateBackgroundVideo();

audioElement.addEventListener('loadedmetadata', ()=>{
    document.getElementById('remainingTime').innerText = formatTime(audioElement.duration);
});

audioElement.addEventListener('error', (e) => {
    console.error('Audio error', e, audioElement.error);
});

console.log('canPlayType mp3:', audioElement.canPlayType('audio/mpeg'));


songItems.forEach((element, i)=>{ 
    element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
    element.addEventListener('click', ()=>{
        const icon = element.querySelector('.songItemPlay');
        if(icon){
            icon.click();
        }
    });
})
 

masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.textContent = '⏸';
        gif.style.opacity = 1;
        makeAllPlays();
        const cur = document.getElementById(songIndex.toString());
        if(cur) cur.textContent = '⏸';
    }
    else{
        audioElement.pause();
        masterPlay.textContent = '▶';
        gif.style.opacity = 0;
        makeAllPlays();
    }
})
function formatTime(sec){
    if(isNaN(sec)) return "0:00";
    const m = Math.floor(sec/60);
    const s = Math.floor(sec%60);
    return m + ':' + (s<10? '0'+s : s);
}

function updateGifPosition(percent){
    const container = document.getElementById('progressContainer');
    const gifEl = document.getElementById('gif');
    const width = container.offsetWidth;
    const x = (percent/100)*width;
    gifEl.style.left = `calc(${percent}% - ${gifEl.offsetWidth/2}px)`;
}

audioElement.addEventListener('timeupdate', ()=>{
    const progress = parseInt((audioElement.currentTime/audioElement.duration)* 100);
    myProgressBar.value = progress;
    document.getElementById('currentTime').innerText = formatTime(audioElement.currentTime);
    updateGifPosition(progress);
});

audioElement.addEventListener('ended', ()=>{
    document.getElementById('next').click();
});

myProgressBar.addEventListener('input', ()=>{
    const newTime = myProgressBar.value * audioElement.duration/100;
    audioElement.currentTime = newTime;
    if(bgVideo){
        bgVideo.currentTime = newTime;
    }
});

myProgressBar.addEventListener('change', ()=>{
    const newTime = myProgressBar.value * audioElement.duration/100;
    audioElement.currentTime = newTime;
    if(bgVideo){
        bgVideo.currentTime = newTime;
    }
});

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.textContent = '▶';
    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{ 
        e.stopPropagation();
        const id = parseInt(e.target.id);
        if(songIndex === id){
            if(audioElement.paused){
                audioElement.play();
                e.target.textContent = '⏸';
                masterPlay.textContent = '⏸';
                gif.style.opacity = 1;
            } else {
                audioElement.pause();
                e.target.textContent = '▶';
                masterPlay.textContent = '▶';
                gif.style.opacity = 0;
            }
            return;
        }
        makeAllPlays();
        songIndex = id;
        updateBackgroundVideo();
        e.target.textContent = '⏸';
        audioElement.src = songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.volume = 1;
        const playPromise = audioElement.play();
        if(playPromise !== undefined){
            playPromise.then(()=>{
                console.log('audio started playing');
            }).catch(err=>{
                console.error('play() failed:', err);
            });
        }
        gif.style.opacity = 1;
        masterPlay.textContent = '⏸';
    });
});

document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex >= songs.length - 1){
        songIndex = 0;
    }
    else{
        songIndex += 1;
    }
    makeAllPlays();
    updateBackgroundVideo();
    const newIcon = document.getElementById(songIndex.toString());
    if(newIcon) newIcon.textContent = '⏸';

    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.textContent = '⏸';
});

const firstButton = document.getElementById('first');
if(firstButton){
    firstButton.addEventListener('click', ()=>{
        songIndex = 0;
        makeAllPlays();
        updateBackgroundVideo();
        const newIcon = document.getElementById(songIndex.toString());
        if(newIcon) newIcon.textContent = '⏸';

        audioElement.src = songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.textContent = '⏸';
    });
}

const lastButton = document.getElementById('last');
if(lastButton){
    lastButton.addEventListener('click', ()=>{
        songIndex = songs.length - 1;
        makeAllPlays();
        updateBackgroundVideo();
        const newIcon = document.getElementById(songIndex.toString());
        if(newIcon) newIcon.textContent = '⏸';

        audioElement.src = songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.textContent = '⏸';
    });
}

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex <= 0){
        songIndex = songs.length - 1;
    }
    else{
        songIndex -= 1;
    }
    makeAllPlays();
    updateBackgroundVideo();
    const newIcon = document.getElementById(songIndex.toString());
    if(newIcon) newIcon.textContent = '⏸';

    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.textContent = '⏸';
});