# Dinusha Chamikara Films

Portfolio and booking website for filmmaker Dinusha Chamikara.

## Structure
```
index.html
css/style.css
js/main.js
assets/  (logo-full.png, logo-mark.png, favicon.png)
```

## Publish on GitHub Pages
1. Create a new repository and upload everything in this folder (keep the folders).
2. Go to Settings > Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, then Save.
4. Your site goes live at `https://<username>.github.io/<repo>/` after a minute.

## Things to edit (js/main.js, top of file)
- `CONFIG`: set the real `email`, `whatsapp` (digits only with country code, e.g. 94771234567) and `whatsappLabel`.
- `IMG`: add real project images, e.g. `IMG["agonal-2024"]="assets/agonal.jpg";` (put the file in `assets/`).
- `VID`: add a YouTube link per project, e.g. `VID["agonal-2024"]="https://youtu.be/xxxx";`
- `REEL`: showreel image path.
- Replace the three placeholder reviews in `index.html` (section `#reviews`).

Projects without an `IMG` entry show a generated placeholder still.
