# A Little World of Swathi 💗
An interactive 18th birthday website. Plain HTML, CSS and JavaScript, with no build step.

## Open in VS Code
1. VS Code: File > Open Folder > `swathi-birthday-website`.
2. Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.
3. Passcode: **2212** (change `PASSCODE` in `js/script.js`).

## Edit content
- **Photos:** put images in `assets/images/` named `photo-01.jpg` to `photo-08.jpg` (or edit `PHOTOS` in `js/script.js`). Missing photos show a placeholder.
- **18 gifts:** edit the `GIFTS` array at the top of `js/script.js`.
- **Letter, quotes, family text:** edit `index.html`.

## GitHub Pages
```
git init
git add .
git commit -m "Swathi birthday website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/swathi-birthday.git
git push -u origin main
```
Then: repo **Settings > Pages > Build and deployment > Deploy from a branch > main / (root) > Save**.
After about a minute the link is `https://YOUR-USERNAME.github.io/swathi-birthday/`. Share that link.
