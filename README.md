# 🎵 Spotify Clone

A simple **Spotify-inspired music player web application** built using **HTML, CSS, and JavaScript**.
This project allows users to play songs, navigate between tracks, and view synchronized background videos while listening to music.

It mimics the core functionality of a music streaming interface while keeping the implementation lightweight and beginner-friendly.

---

## 📸 Project Screenshot

<img width="1919" height="1025" alt="image" src="https://github.com/user-attachments/assets/f922382e-1f32-4445-af7a-1a43fa9dacba" />


*(Add your screenshot inside a folder named `screenshots` in the repository.)*

---

## 🚀 Features

* ▶️ Play / Pause music
* ⏮️ First track button
* ⬅️ Previous track button
* ➡️ Next track button
* ⏭️ Last track button
* 🎵 Dynamic song list
* 📊 Progress bar with seek functionality
* ⏱️ Current time & total duration display
* 🎬 Background video synced with audio
* 🎧 Song cover images
* 📱 Responsive design

---

## 🛠️ Technologies Used

* **HTML5** – Structure of the application
* **CSS3** – Styling and responsive layout
* **JavaScript (Vanilla JS)** – Music player functionality
* **Google Fonts** – Typography

---

## 📂 Project Structure

```
Spotify_Clone
│
├── index.html          # Main webpage
├── style.css           # Styling of the application
├── script.js           # Music player functionality
├── logo.png            # Spotify logo
├── bg.jpg              # Background image
├── playing.gif         # Animation for playing music
│
├── covers/             # Song cover images
│   ├── Barbaad.jpg
│   ├── Dhun.jpg
│   ├── Humsafar.jpg
│   ├── Saiyarra.jpg
│   └── Saiyarra_Reprise.webp
│
├── songs/              # MP3 audio files
│   ├── Barbaad.mp3
│   ├── Dhun.mp3
│   ├── Humsafar.mp3
│   ├── Saiyarra.mp3
│   └── Saiyarra_Reprise.mp3
│
├── videos/             # Background videos for songs
│
└── check_songs.py      # Utility script to check audio files
```

---

## ⚙️ How It Works

1. The **song list** is stored inside the `songs` array in `script.js`.
2. Each song object contains:

   * Song name
   * Audio file path
   * Cover image path
   * Background video path
3. When a song is played:

   * The audio starts playing
   * The background video loads and synchronizes with the song
4. The **progress bar** updates based on the song’s current time.

---

## ▶️ How to Run the Project

1. Clone the repository

```bash
git clone https://github.com/Ankit-kumar516/Spotify_Clone.git
```

2. Open the project folder

```bash
cd Spotify_Clone
```

3. Open **index.html** in your browser
   or run using **Live Server in VS Code**.

---

## 👨‍💻 Author

**Ankit Kumar**

GitHub:
[https://github.com/Ankit-kumar516](https://github.com/Ankit-kumar516)

---
* Make your **README look 10× more professional**
* Add **badges (HTML CSS JS badges)**
* Add **live demo with GitHub Pages**
* Make your project look **like a senior developer project** on GitHub.
