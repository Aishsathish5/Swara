# Swara website

Plain HTML, CSS and JavaScript. No build step.

## Put it online
1. Upload everything in this folder to a new GitHub repository.
2. In Netlify: Add new project, import from GitHub, pick the repository, deploy.
3. In Netlify: Forms, Enable form detection, then redeploy.
4. In Netlify form notifications, add an email notification to your business email.
5. Send yourself a test inquiry from the live site and check it arrives.

## Before you share it
- `js/config.js`: add your business email and social links.
- Add `assets/mac-desktop.jpg` (wide) and `assets/mac-mobile.jpg` (tall) screenshots.
- Find and replace `https://YOUR-SITE.netlify.app` with your real address in all files.
- Check the MAC case study text on `portfolio.html` and `index.html`, and add the tools you used.
- Read the privacy policy and terms with a parent or other adult.

## Editing
- Colors and fonts: top of `css/styles.css`.
- Words: each page is its own `.html` file. The menu and footer repeat in every file.

## Preview on your computer
Run `python3 -m http.server` in this folder and open http://localhost:8000.
The form only sends on Netlify.
