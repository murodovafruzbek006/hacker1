# CyberHub

Kali Linux, Nmap va Whois haqida 2 sahifali statik veb-sayt.

## Tuzilishi

- `index.html` — 1-sahifa (nikneym kiritish)
- `dashboard.html` — 2-sahifa (Kali Linux, Nmap, Whois, rasmlar galereyasi va HTML ichiga doimiy biriktirilgan 2 ta YouTube video)
- `assets/css/style.css` — dizayn uslublari
- `assets/js/app.js` — sahifa mantiqi
- `assets/images/` — sayt rasmlari

## YouTube videolarini o'zgartirish

Videolar foydalanuvchi tomonidan o'zgartirilmasligi uchun to'g'ridan-to'g'ri `dashboard.html` ichidagi `<iframe>` teglarida saqlangan (`CeXdWkuyxMQ` va `lN0IYhdhuJs`). Ularni almashtirish uchun faqat `dashboard.html` dagi tegishli `embed/<VIDEO_ID>` qismini tahrirlang.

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
