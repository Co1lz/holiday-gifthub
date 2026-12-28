# 🎁 GiftHub — Interactive Holiday Gift Hubs for Every Celebration

**Live Website:** https://co1lz.github.io/holiday-gifthub/

An **Abeto (`abeto.app`)-inspired** interactive web platform expanded to **every holiday and personal milestone on Earth**, engineered as a zero-dependency static web app ready for **GitHub Pages**.

Users create an account, enter their personal details (**Birthday, Country, Cultural Heritage, Faith/Spiritual Traditions, Relationship Status/Anniversary, and Family & Life Milestones**), automatically discover every holiday they celebrate across the year, and decorate bespoke **2.5D interactive Gift Hubs** where friends and family drop wrapped presents and secret notes that remain **strictly locked until midnight (`00:00`)** on the holiday.

---

## ✨ Core Features

- **Account Creation & 4-Step Holiday Discovery Wizard**:
  - Local multi-account vault with Web Crypto `SHA-256` + salted password hashing, session persistence, and full `.json` account backup/restore.
  - Entering your details automatically evaluates **33+ world, cultural, religious, civic, and personal celebrations** (Gregorian, Nth-weekday, Computus Easter, Lunar, Hijri/Islamic, Hebrew/Jewish, Hindu, Persian, and personal dates) and explains **why** each holiday matched your profile.
  - Add unlimited **Custom Personal Holidays** or opt into extra world holidays anytime.
- **15 Bespoke Interactive 2.5D Holiday Centerpieces (HTML5 Canvas @ 60 FPS)**:
  - 🎄 **Evergreen Fir Tree** (Christmas, St. Nicholas, Boxing Day, Three Kings, Winter Solstice)
  - 🏮 **Crescent & Swaying Fanous Courtyard** (Ramadan, Eid al-Fitr, Eid al-Adha)
  - 🕎 **Menorah / Kinara Snowy Window** (Hanukkah, Kwanzaa)
  - 🪔 **Rangoli Mandala & Glowing Clay Diyas** (Diwali, Holi, Raksha Bandhan, Vaisakhi, Vesak, Día de Muertos)
  - 🎂 **3-Tier Celebration Cake & Balloons** (Birthdays, Pet Gotcha Days)
  - 🧧 **Plum Blossom & Red Lantern Hongbao Tree** (Lunar New Year, Mid-Autumn Festival)
  - 🥂 **Art-Deco Midnight Clock Spire & Fireworks** (New Year's Celebration)
  - 💝 **Blooming Rose & Fairy-Light Arch** (Valentine's Day, Anniversaries, White Day)
  - 🎃 **Enchanted Twisted Oak & Jack-o'-Lantern Porch** (Halloween)
  - 🐣 **Spring Blossom Filigree Egg Meadow** (Easter)
  - 💐 **Botanical Bouquet Conservatory** (Mother's Day, Nowruz, Friendship Day)
  - 🍂 **Golden Autumn Gratitude Maple** (Thanksgiving, Rosh Hashanah)
  - 🎓 **Illuminated Laurel Milestone Pedestal** (Graduation, Father's Day, Purim)
  - 🏡 **Crackling Fireplace Hearth & Wreath** (Housewarming)
  - 🍼 **Dreamy Cloud & Starlight Nursery Mobile** (Baby Shower)
- **Deep Studio Personalization**:
  - Customize centerpiece sculpture, 5 material/color themes, 6 atmospheric backdrops, 6 twinkling fairy-light/flame palettes, 8 toppers, 6 ambient weather particle systems, and optional **Real-Gift Wishlist Hints** that friends can secretly reserve!
- **Midnight Timed Lock & Music-Box Unwrapping Ceremony**:
  - Before `00:00` local time on the holiday, tapping any wrapped gift shakes its padlock with a synthesized metallic clink and shows the live countdown.
  - At midnight (or in optional Owner **Demo Midnight Peek** testing mode), gifts pulse with golden light—untie the ribbon to hear one of **5 synthesized Web Audio music-box melodies**, unmask `"Mystery Friend"` senders, and read your keepsake letter!
- **Serverless GitHub Pages Link Sharing (`#share=` & `#giftdrop=`)**:
  - Shareable `#share=...` URLs encode your Gift Hub's full visual design and outer gift wrappers without leaking unread secret messages.
  - Friends on remote devices can generate a sealed `#giftdrop=...` return link/code to DM back on WhatsApp/iMessage so their locked gift lands directly on your centerpiece.

---

## 🛠️ Running Locally

Serve the `holiday-gifthub` folder with any static HTTP server:

```bash
cd holiday-gifthub
python -m http.server 8090
```
*(or `npx serve .`)*, then open `http://localhost:8090`.

---

## 🚀 Deploying to GitHub Pages

This project includes both `.nojekyll` and `.github/workflows/deploy.yml` so it works seamlessly with **either** GitHub Actions deployment or direct `main`-branch deployment:

1. Create a new repository on GitHub (e.g., `holiday-gifthub`).
2. Push this folder to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: GiftHub all-holidays web platform"
   git branch -M main
   git remote add origin https://github.com/<your-username>/holiday-gifthub.git
   git push -u origin main
   ```
3. In your GitHub repository → **Settings → Pages**:
   - Under **Build and deployment → Source**, choose **GitHub Actions** (uses `.github/workflows/deploy.yml` automatically) **or** **Deploy from a branch** (`main` / `/ (root)`).
4. Your site will go live at `https://<your-username>.github.io/holiday-gifthub/`.

---

## 📁 Project Structure

```text
holiday-gifthub/
├── .github/workflows/deploy.yml  # Automated GitHub Pages deployment
├── .nojekyll                     # Static asset serving flag for GitHub Pages
├── icon.svg                      # Vector GiftHub emblem & favicon
├── manifest.webmanifest          # Installable PWA manifest
├── index.html                    # Semantic SPA layout & views
├── styles.css                    # Festive midnight-velvet glassmorphic UI
└── src/
    ├── app.js                    # Auth, 4-step wizard, dashboard, studio & unwrapping flows
    ├── audio/chimes.js           # Procedural Web Audio music-box & padlock SFX
    ├── data/holidays.js          # 33+ world & milestone holidays + multi-calendar date engine
    ├── engine/sceneRenderer.js   # 60 FPS 2.5D HTML5 Canvas holiday centerpiece & gift renderer
    └── state/store.js            # Multi-account vault, profile persistence & URL share codec
```
