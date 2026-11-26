# CyberHub

Kali Linux, Nmap va Whois haqida 2 sahifali statik veb-sayt.

## Tuzilishi

- `index.html` — 1-sahifa (nikneym kiritish)
- `dashboard.html` — 2-sahifa (Kali Linux, Nmap, Whois, rasmlar galereyasi va 2 ta YouTube video joyi)
- `assets/css/style.css` — dizayn uslublari
- `assets/js/app.js` — sahifa mantiqi va `DEFAULT_VIDEOS` sozlamasi
- `assets/images/` — sayt rasmlari

## YouTube videolarni doimiy ulash

`assets/js/app.js` faylidagi `DEFAULT_VIDEOS` ichiga 2 ta YouTube linkini yozing:

```js
const DEFAULT_VIDEOS = {
  video1: 'https://www.youtube.com/watch?v=VIDEO_ID_1',
  video2: 'https://youtu.be/VIDEO_ID_2',
};
```

## GitHub va Vercel'ga joylash

1. GitHub'da yangi repository oching (masalan, `cyber-hub`).
2. Ushbu papkadan push qiling:
   ```bash
   git remote add origin https://github.com/<USERNAME>/cyber-hub.git
   git push -u origin main
   ```
3. Vercel'da **Add New -> Project** ni tanlang, `cyber-hub` repository'ni import qiling:
   - **Framework Preset:** `Other`
   - **Build Command:** bo'sh qoldiring
   - **Output Directory:** `.` (yoki bo'sh qoldiring)
   - **Deploy** tugmasini bosing.
