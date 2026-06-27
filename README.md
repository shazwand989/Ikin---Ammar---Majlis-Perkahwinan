# Ikin & Ammar — Majlis Perkahwinan 💍

Digital wedding invitation website for **Norashikin Ilyana Binti Rosli** & **Ammar Rusyaidi Bin Ahmat**.

Built with **Tailwind CSS** (CDN) — fully responsive, single-page design.

## Event Details

| Info | Details |
|------|---------|
| **Couple** | Norashikin Ilyana Binti Rosli & Ammar Rusyaidi Bin Ahmat |
| **Date** | 08 Ogos 2026 (Sabtu) |
| **Time** | 11:00 AM – 5:00 PM |
| **Venue** | No. 107/108, Jalan Kenanga 2, Bandar Baru Changkat Lada, 36800 Kampung Gajah, Perak |

## Pages / Sections

| Section | Description |
|---------|-------------|
| **Home** | Full-screen hero with floral background, couple name & "Buka Undangan" CTA |
| **Pasangan** | Bride & groom profiles with photo cards |
| **Jemputan** | Formal Malay wedding invitation text |
| **Butiran** | Date, time, venue cards + live countdown timer |
| **Lokasi** | Address card + Google Maps link |
| **Doa** | Islamic prayer & hopes section |
| **Galeri** | Photo gallery grid |
| **RSVP** | Attendance confirmation form (supports Google Sheets backend) |
| **Music** | Floating music player button (bottom-right) |

## Features

- 🎨 **Tailwind CSS** — utility-first, fully responsive
- ⏳ **Countdown Timer** — live countdown to 8 August 2026
- ✉️ **RSVP Form** — with attendance (Hadir / Tidak Hadir), guest count & messages
- 📍 **Google Maps** — direct link to venue
- 🎵 **Music Player** — floating toggle (P. Ramlee instrumental)
- 🌙 **Dark Theme** — olive & charcoal palette
- 📱 **Mobile Responsive** — works on all screen sizes
- 🔄 **Scroll Animations** — fade-in on scroll

## Setup RSVP with Google Sheets

1. Go to [Google Sheets](https://sheets.google.com) → create a **new blank spreadsheet**
2. **Extensions → Apps Script** → delete any starter code
3. Copy the entire contents of `google-apps-script.gs` and paste into Apps Script
4. Click **Save** (💾), then **Deploy → New Deployment**
5. Choose type: **Web app**, set:
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy**, copy the URL
7. In `index.html`, find `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE` and replace with your URL

## Project Structure

```
output copy/
├── index.html              # Main wedding site
├── google-apps-script.gs   # Google Sheets RSVP backend (copy to Apps Script)
├── README.md
├── images/                 # 19 design assets (.png/.jpg)
└── sound/                  # P. Ramlee background music (.mp3)
```

## Language

Bahasa Malaysia (Malay)

