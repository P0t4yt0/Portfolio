# Ana Pauline T. Cruz: Portfolio

Plain HTML, CSS and JavaScript. No frameworks, no build step.

## Structure
```
portfolio/
├── index.html          page layout and fixed text (hero, about, contact)
├── css/style.css       colors (top of file), layout, responsive rules
├── js/script.js        EDIT CONTENT HERE: projects, experience, skills, certificates
└── assets/
    ├── images/         profile.jpg + project screenshots + certificate images
    ├── icons/
    └── documents/      Cruz_Ana_Pauline_Resume.pdf
```

## Replace the placeholders
All links and files are controlled from the top of `js/script.js` (the `site` block):
- **Profile photo:** save the image as `assets/images/profile.jpg`, then set `photo: "assets/images/profile.jpg"`.
- **Resume:** save your PDF as `assets/documents/Cruz_Ana_Pauline_Resume.pdf` (or change `resume:` to match your file name). Both resume buttons update automatically.
- **LinkedIn / GitHub:** paste full URLs into `linkedin:` and `github:`. Their buttons stay hidden until you do, so recruiters never see dead links.
- **Email:** change `email:`.
- **Project screenshots:** put images in `assets/images/`, then in the project's entry set `shots:["assets/images/taralets-1.png","assets/images/taralets-2.png"]`. The first one becomes the card image.
- **Project text:** replace every `[bracketed]` placeholder (problem and solution) with accurate details.
- **Certificates:** scan or screenshot each one into `assets/images/`, then add `image:"assets/images/cert-ibm.png"` to that entry in `certifications` or `seminars`. A "View certificate" link appears.
- **Leadership photos:** save pictures in `assets/images/gallery/`, then edit the `gallery` list in `js/script.js`: `{ src:"assets/images/gallery/event1.jpg" }`. On the site they sit in one clickable folder (under the Leadership timeline): tap it and the photos fly out. No captions. Add or delete lines freely; the layout adjusts to any number of photos.
- **Skill match game:** edit the `pairs` list in `js/script.js` (`["Tool", "what it is used for"]`). Keep at least 2 pairs.
- **New certificate or seminar:** copy one `{ title, by, date }` line.

## Run locally (VS Code)
1. Install VS Code, then **File > Open Folder** and choose `portfolio`.
2. Install the **Live Server** extension, right-click `index.html`, then **Open with Live Server**.
   (Or just double-click `index.html`.)

## Upload to GitHub
1. Create a GitHub account and a new **public** repository named `portfolio` (no README).
2. In the VS Code terminal inside the folder:
```
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

## Publish with GitHub Pages
1. On the repo: **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
3. After a minute your site is at `https://YOUR-USERNAME.github.io/portfolio/`. Put this link in your OJT applications.
4. After any change: `git add . && git commit -m "Update" && git push`.
