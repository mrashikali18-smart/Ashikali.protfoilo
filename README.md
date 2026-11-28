# ASHIK.DEV — portfolio of A. Ashik Ali
React, Vite, Tailwind CSS, Framer Motion, Lucide.

## Finish these
1. Repositories: paste exact URLs into `repo` in `src/data/content.js`.
2. Screenshots (optional): `src/assets/findjobs.png`, `src/assets/correctway.png`.
3. Resume: replace `public/Ashik_Ali_Resume.pdf` if you have your own.
4. Contact form: after deploying, send a test message and click the FormSubmit activation email.

## Folders
    index.html          SEO metadata
    public/             favicon, resume
    src/App.jsx         page, loader, footer
    src/components/     Navbar, Hero, Sections, Contact, ui
    src/data/content.js links, skills, projects
    src/assets/         photo, screenshots
    scripts/resume.py   regenerates resume (needs reportlab)

## Install and run (Node.js 20+)
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

## VS Code
File > Open Folder > this folder, then Terminal > New Terminal and run the commands above.

## GitHub
Create an empty repo named `portfolio`, then:

    git init
    git add .
    git commit -m "Initial portfolio"
    git branch -M main
    git remote add origin https://github.com/mrashikali18-smart/portfolio.git
    git push -u origin main

## Vercel
vercel.com > sign in with GitHub > Add New > Project > import `portfolio` > Vite preset > Deploy.
Vercel then shows your live URL.
