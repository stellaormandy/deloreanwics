# ⚡ Fact to the Future

> *Where we're going, we don't need dial-up.*

## ▶️ [Play it live: deloreanwics.vercel.app](https://deloreanwics.vercel.app)

No install needed. It works on laptops and phones. Turn your sound on!

A cute pixel-art time machine built for **WICS Hack to the Future**. Press start, wiggle your mouse like your flux is on the line, and the faster you go, the further back in time you land. You arrive with a postcard: a fun fact from the year you crashed into.

```
   1510 ◄━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 2022
   flat out                       wiggle harder                  barely moving
```

---

## 🕹️ How to play

| Step | What happens |
|---|---|
| **0. Pick a driver** | Choose **Roxy** (mixtape queen), **Dash** (skater, never brakes) or **Juno** (inventor, goggles on) on the left. They ride in the front window. |
| **1. Ignition** | Hit **START** (or press space). Shortcuts: in **Click** mode just click the game screen, and in **Word** mode just start typing. The engine turns over and the wheels start to spin. |
| **2. Floor it** | Depends on the mode you pick on the side: **Wiggle** (move your mouse or drag your finger as fast as you can), **Click** (click or tap as fast as you can), or **Word** (type chill sentences one word at a time). You get **5 seconds** (15 for Word), and in Wiggle and Click mashing keys counts too. |
| **3. Time jump** | Lightning, a white flash, and you're there. Your average speed picks the year. |
| **4. Postcard** | A pop-up shows a fun fact from that year. Hit **DRIVE AGAIN** to keep travelling. |
| **5. Passport** | Every new year you land on gets stamped into your **time-travel passport** under the game. Collect them all, and click any stamp to reread its postcard. |
| **6. Locations** | Every **10 stamps** unlocks a new place to drive, picked under the game. The locations stay secret (**???**) until you are next in line to unlock them. Each one works by day and by night. |
| **⚙️ Settings** | The **SETTINGS** button in the top-right corner has a **difficulty slider** (Super easy → Expert). Trackpads differ a lot, so if yours makes it hard to go far back, slide it easier. Harder settings also use sentences with longer words in Word mode. |

---

## 🚗 Fire up the time machine (run it locally)

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/stellaormandy/deloreanwics
cd deloreanwics
npm install
npm run dev
```

Then set your destination to **http://localhost:3000**. (Just want to play? Use the [live site](https://deloreanwics.vercel.app) instead.) The home page drops you straight into the game.

---

## 📅 Change the timeline (edit the facts)

All the postcards live in **`public/facts.csv`**, a normal spreadsheet file. You don't have to touch any code.

1. Open `public/facts.csv` in Google Sheets, Excel or Numbers.
2. Keep the three column headings exactly as they are: **`year`**, **`title`**, **`fact`**.
3. Add, edit or delete rows. One row is one postcard.
4. Save or export it as **CSV** with the same name, and refresh the page.

| year | title | fact |
|---|---|---|
| 1969 | One small step | Apollo 11 landed on the Moon. Margaret Hamilton led the team that wrote the onboard flight software... |

The timeline stretches itself to fit your data. If your oldest fact is 1900, flat out takes you to 1900.

**Players can bring their own facts too.** Under the game, a **Load your own facts (.csv)** button lets anyone load their own spreadsheet. It only changes their own browser. The passport pauses while you play with your own facts, and **Back to our facts** switches back.

The year column understands `1969`, `1,000`, `c. 1440`, `1969 AD` and `500 BC`.

### Where to find good facts

- Wikipedia's year pages, like *1985 in science* or *1977 in spaceflight*
- [NASA History](https://www.nasa.gov/history/) for space firsts
- [Computer History Museum timeline](https://www.computerhistory.org/timeline/) for tech milestones
- The Smithsonian and national science museums for inventions and "firsts"

Check every fact against a second source before it goes in. A time traveller with wrong facts is just a liar with a car.

---

## ⌨️ Add your own Word mode sentences

The sentences live in the `SENTENCES` list near the top of the script in `public/time-drive.html`. Keep them chill: lowercase, no punctuation, and short words, so they fit the panel on phones too.

---

## 🔧 Under the hood

| Part | How it works |
|---|---|
| **Pixel art** | Everything is drawn on a tiny 192×108 canvas, then stretched with `image-rendering: pixelated` so every pixel turns into a chunky block. |
| **Animation** | `requestAnimationFrame` redraws about 60 times a second. Wheel spin and road scroll speed up with your mouse. |
| **Game modes** | Each mode turns its input into a rate. **Wiggle** adds up mouse distance (pixels per second), **Click** counts clicks (clicks per second), and **Word** counts correctly typed letters plus spaces (100 words a minute is flat out). The rate is divided by that mode's "flat out" value to get 0–1, which picks the year. Add a new mode in the `MODES` object in `time-drive.html`. |
| **Time circuits** | Facts are sorted newest to oldest and each one gets an equal slice of the speed dial, so every postcard is reachable. The dial is curved (`HARD = 1.8` in `time-drive.html`): half effort gets you about a third of the way back, and the very oldest facts need a true flat-out run. Raise `HARD` to make it harder. |
| **Sound** | Made live in the browser with the Web Audio API, so there are no audio files. The engine hum follows your speed. Toggle it with **SOUND ON/OFF** on the game screen. |
| **Sharing** | **SHARE** on a postcard opens your phone's share sheet, or copies the postcard text and site link on a laptop. |
| **Postcards** | `facts.csv` is fetched when the page loads. If it can't load, a backup copy of the facts built into the page is used. |

### 🗺️ Map of the time stream

```
deloreanwics/
├── public/
│   ├── time-drive.html               ← the whole game (HTML + CSS + JS in one file)
│   ├── facts.csv                     ← the postcards: edit me!
│   ├── fact-to-the-future-logo.png   ← our logo (original, smooth)
│   └── fact-to-the-future-logo-pixel.png ← pixel-art version used as the title
├── app/
│   ├── page.tsx                      ← home page, sends you to the game
│   └── layout.tsx                    ← page title and wrapper
└── README.md                         ← you are here (in this timeline)
```

---

## 🚀 Next stops on the roadmap

- [ ] Make it installable as a phone app (PWA)
- [x] Engine hum
- [ ] Time-jump *zap* and more sounds
- [ ] A high-score board for the furthest trip
- [ ] More postcards from more decades

---

## 👩‍💻 The crew

Built by team DELOREAN at the **WICS Hack to the Future** vibe coding night, November 2026.

> Great Scott! If you made it this far, go play it.
