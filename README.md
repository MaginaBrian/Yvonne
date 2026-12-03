# Yvonne's Birthday Site (React + Vite)

## Run it
    npm install
    npm run dev        # open the local link it prints
    npm run build      # production files go to /dist (upload to Netlify, Vercel, GitHub Pages...)

## Customise (all in src/data.js)
- PHOTOS: 23 photos are in /public/photos (1.jpg to 23.jpg). Replace files or edit titles and captions.
- PLAYLIST: the Spotify link and the scannable card (public/photos/spotify-code.jpg).
- Colours live at the top of src/styles.css (the :root variables).

## Structure
- src/App.jsx   Hero, Museum (auto-sliding gallery), Playlist, Thoughts journal
- src/data.js   Photos, songs, storage key
- src/styles.css  All styling, light and dark themes

Yvonne's thoughts are saved in the browser's localStorage (per device and browser), so they survive refreshes.
# Yvonne
