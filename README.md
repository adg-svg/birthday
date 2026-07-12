# Mahal's Birthday Quest 🎮💙

A tiny retro-arcade website, dressed up in a romantic deep-blue night
theme: a "catch the hearts" mini-game that unlocks a Memory Lane
slideshow, a song, and a birthday message for Carl.

## 📂 Where to put your photos, video, and song

The `assets` folder already has placeholder files sitting in it with
the exact names the site expects — you'll literally see them when you
open the folder, and each placeholder image/video says right on it
what to replace. Just drag your real file in and **rename it to match
exactly** (this overwrites the placeholder):

```
mahal-birthday/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── memory1.jpg   ← replace with photo 1
    ├── memory2.jpg   ← replace with photo 2
    ├── memory3.jpg   ← replace with photo 3
    ├── memory4.jpg   ← replace with photo 4
    ├── memory5.jpg   ← replace with photo 5
    ├── memory6.jpg   ← replace with photo 6
    ├── video.mp4     ← replace with your video
    └── song.mp3      ← replace with your song
```

That's it — no code editing needed just to swap in your own media.
Want more than 6 photos, or different file names? See "Customize the
text" further down.

## How to open it in VS Code

1. Unzip the folder and open it in VS Code (`File > Open Folder…`).
2. Install the **Live Server** extension (search "Live Server" in the
   Extensions panel — the one by Ritwick Dey).
3. Right-click `index.html` in the file explorer → **Open with Live Server**.
   It'll open in your browser and auto-refresh as you edit.

   (No Live Server? Just double-click `index.html` to open it directly
   in a browser — everything still works, it just won't auto-refresh.)

## Add your own photos & video

Drop your files into the `assets` folder using these exact names:

- `assets/memory1.jpg`, `assets/memory2.jpg`, `assets/memory3.jpg`, etc.
  — each one becomes its own big, full-size slide in "Memory Lane"
- `assets/video.mp4` — the video slide at the end of Memory Lane

Until you add them, a placeholder graphic shows instead so nothing looks broken.

### Want more (or fewer) than 6 photos?

Open `script.js` and find the `photos` array near the top:

```js
photos: [
  { src: "assets/memory1.jpg", caption: "our first photo together" },
  { src: "assets/memory2.jpg", caption: "that random Tuesday that felt like a movie" },
  // add as many of these lines as you want, just keep the { }, and comma
],
```

Add a new line for every extra photo (make sure the file name matches
something you actually put in `assets`), or delete lines you don't
need. Edit each `caption` to say whatever you want under that photo.

> Tip: keep photos and the video reasonably sized (a phone photo is
> fine as-is; if a video is huge, consider compressing it) if you'll
> ever want to send this folder to someone else — email/drive
> attachments have size limits.

## Add a song

Drop an MP3 into `assets/song.mp3`. A little music button sits in the
bottom-left corner on every screen so he can play/pause it whenever he
wants (browsers block sound from auto-playing, so it always starts as
a tap, not automatically). Change the display title in `script.js`:

```js
song: { src: "assets/song.mp3", title: "our song" },
```

I can't generate or embed an actual copyrighted track for you, so
pick a song that reminds you of him and use your own file — that'll
make it more personal anyway.

## Customize the text

Open `script.js` — right at the top there's a `CONFIG` block:

```js
const CONFIG = {
  name: "Mahal",
  goalScore: 8,         // hearts needed to "level up"
  gameSeconds: 30,      // how long the game lasts
  photos: [ ... ],
  video: { ... },
  song: { ... },
  message: `...`,       // the birthday message on the final screen
};
```

Edit `message` to whatever you want to say — line breaks are kept
exactly as you type them. Change `goalScore` or `gameSeconds` to make
the game easier/harder. The outro credits text lives directly in
`index.html` near the bottom, in the section marked `SCREEN 6: OUTRO`
— edit it the same way you'd edit any text on a page.

## Get a QR code so he can scan it on his phone

The site is fully responsive already — it works great on a phone
browser as-is. To make it scannable:

1. Upload the folder somewhere free and fast, e.g.
   [Netlify Drop](https://app.netlify.com/drop) — just drag the whole
   folder onto the page, no signup needed, and it gives you a live link.
2. Copy that link.
3. Back on the birthday site, tap the little ▤ button in the
   bottom-right corner, paste the link, and hit **Generate** — it'll
   turn the link into a QR code you can screenshot or show him
   directly to scan.

## How the site flows

1. **Start screen** — arcade-style title card, "Press Start."
2. **Game screen** — catch falling hearts before the timer runs out.
   Hit the goal score to level up (or retry if you don't).
3. **Level up screen** — a quick celebratory transition.
4. **Memory Lane** — big, full-size photo slides (one per slide, with
   its own caption), ending on a video slide. Arrows, dots, and arrow
   keys all navigate between slides.
5. **Surprise screen** — your birthday message, with a confetti burst.
6. **Outro** — a cute little credits reel before "Play Again."

Have fun — happy birthday to Carl! 🎉

