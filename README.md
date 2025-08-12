# ⏱ Stoper – Moduł 15.1 (React)

Prosty, schludny stoper zbudowany w React. Start/Stop/Reset, format czasu **HH:mm:ss.ms**, stylowanie **CSS Modules + SASS**, poprawny cleanup interwału.

## Stos technologiczny
- React (hooki: `useState`, `useEffect`)
- CSS Modules + SASS
- ESlint/CRA defaults

## Funkcje
- Start – uruchamia interwał (`setInterval`)
- Stop – zatrzymuje interwał (`clearInterval`)
- Reset – zeruje licznik
- Blokada wielokrotnego startu
- Cleanup interwału przy unmount

## Instalacja & uruchomienie
```bash
npm install
npm start
