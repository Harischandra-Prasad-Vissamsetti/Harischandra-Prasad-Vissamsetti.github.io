# Harischandra Prasad Vissamsetti: Portfolio Website

A fast, responsive personal portfolio built with plain HTML, CSS and JavaScript. There is nothing to install and no build step, so it runs by double-clicking `index.html` and deploys free on GitHub Pages.

All content (projects, certificates, skills, achievements, internships, links, resume) lives in small data files. Adding a project or certificate means copying a block of text, never redesigning the site.

---

## 1. Folder structure

```
portfolio/
├── index.html                 Page structure and SEO tags
├── css/
│   └── styles.css             All styling (colors are variables at the top)
├── js/
│   ├── main.js                Site logic (you rarely need to touch this)
│   └── data/                  <-- YOUR CONTENT LIVES HERE
│       ├── profile.js         Name, links, photo, resume, about text, contact form
│       ├── education.js       Full education history
│       ├── skills.js          Skill groups
│       ├── projects.js        Project cards
│       ├── internships.js     Internship experience
│       ├── certificates.js    Certificate gallery
│       └── achievements.js    Competitions and awards
├── assets/
│   ├── favicon.svg
│   ├── resume/                Put your resume PDF here
│   └── images/
│       ├── profile/           Your photo
│       ├── projects/          Project screenshots
│       └── certificates/      Certificate images
├── .nojekyll                  Tells GitHub Pages to serve files as-is
└── README.md
```

---

## 2. Run it locally

**Quickest:** double-click `index.html`. It opens in your browser.

**Better (matches the live site):** use VS Code with the free **Live Server** extension.

1. Install [Visual Studio Code](https://code.visualstudio.com/) (free).
2. Open VS Code, choose **File > Open Folder**, and select the `portfolio` folder.
3. Open the Extensions panel (Ctrl+Shift+X), search for **Live Server** (by Ritwick Dey), and install it.
4. Right-click `index.html` and choose **Open with Live Server**. The page reloads every time you save a file.

Without VS Code, run `python -m http.server 8000` inside the folder and open `http://localhost:8000`.

> The resume download check only works over `http://` (Live Server, GitHub Pages). With a double-clicked file it still tries to download.

---

## 3. Replace the placeholders (do this first)

| What | Where | What to do |
|---|---|---|
| LinkedIn / GitHub / email | `js/data/profile.js` > `links` | Paste your full URLs and email address. Until you do, those buttons show a short notice instead of opening a wrong page. |
| Profile photo | `js/data/profile.js` > `photo` | Save a portrait photo (about 800 x 1000 px, JPG or WebP, under 200 KB) in `assets/images/profile/`, then set `photo: "assets/images/profile/yourfile.jpg"`. The same photo replaces the "HV" in the large portrait and in the small round logo at the top-left. For a separate close-up for the logo, set `avatar`. |
| Resume | `assets/resume/` | Save your PDF as `Harischandra_Prasad_Vissamsetti_Resume.pdf` (or change the path in `profile.js` > `resume`). To update it later, just replace the file. |
| Your name | `js/data/profile.js` > `name` | Enter your full name once here. It appears on one line in the hero. Also update the `<title>` and the `"name"` in the JSON-LD block inside `index.html`, because search engines read those. |
| Education | `js/data/education.js` | Fill in institution, university or board, years and grade for the MCA, and replace or delete the two placeholder entries. Copy a block to add more. |
| About text | `js/data/profile.js` > `about` | I wrote it only from the facts you gave me. Edit it to sound like you. |
| Project repos | `js/data/projects.js` > `repoUrl` | Paste each GitHub repository URL. |
| Project screenshots | `js/data/projects.js` > `image` | Save screenshots in `assets/images/projects/` and set the path. Until then, a "Screenshot coming soon" box shows. |
| Certificates | `js/data/certificates.js` | Replace the four placeholder entries with real ones (see section 5). |
| Achievements | `js/data/achievements.js` | Replace the four placeholder entries with real ones. |
| Internship certificate | `js/data/internships.js` > `certificateImage` | Add the image path. |
| "Placeholder" tags | `js/data/profile.js` > `site.showPlaceholderBadges` | Set to `false` to hide all tags, or delete `placeholder: true` from each real entry. |
| Page title and description | `index.html` `<head>` | Update if your wording changes. |

---

## 4. Add a project

Open `js/data/projects.js`, copy the commented template at the bottom, paste it after the last project (remember the comma between blocks), and fill it in:

```js
{
  id: "sales-dashboard",              // unique, lowercase, no spaces
  title: "Sales Dashboard in Power BI",
  categories: ["Data Analytics"],     // new categories become filter buttons automatically
  summary: "One or two sentences shown on the card.",
  description: "Optional longer text for the View Project window.",
  technologies: ["Power BI", "Excel"],
  features: ["First key point", "Second key point"],
  metrics: [{ label: "Reports built", value: "5" }],   // optional, use only true numbers
  image: "assets/images/projects/sales-dashboard.png",
  imageAlt: "Sales dashboard overview",
  demoUrl: "",                        // live demo link, or ""
  repoUrl: "https://github.com/your-username/sales-dashboard"
}
```

- The grid, filter buttons and counters update by themselves.
- Up to 6 projects show at first. More appear behind **View More Projects** (change the number in `profile.js` > `site.initialProjectsVisible`).
- While everything fits on screen, that button becomes **View More Projects on GitHub** and opens your repositories page.

## 5. Add a certificate, skill, achievement or internship

**Certificate** (`js/data/certificates.js`): copy a block, set the fields, and remove `placeholder: true`.

```js
{
  id: "nptel-python-data-science",
  category: "NPTEL",                  // creates a filter button
  title: "Course title exactly as printed",
  issuer: "NPTEL",
  date: "March 2026",                 // free text; leave "" if unknown
  credentialId: "",                   // only if printed on the certificate
  image: "assets/images/certificates/nptel-python.jpg",
  verifyUrl: ""                       // official verification link, optional
}
```
Empty fields are simply hidden. Visitors can enlarge any certificate and flip through them with the arrow buttons or arrow keys.

**Skill** (`js/data/skills.js`): add `{ name: "Pandas", icon: "table" }` to a group's `items`. To add a whole group, copy a group block. Available icons are listed at the top of that file.

**Achievement** (`js/data/achievements.js`): copy a block and fill in `title`, `event`, `date`, `description`. Icons: `pen`, `help`, `image`, `trophy`, `award`.

**Internship** (`js/data/internships.js`): copy the block, newest first.

---

## 6. Connect the contact form (free)

A static website has no server, so the form cannot send email by itself. Until you connect a service, it validates the input and then tells the visitor honestly that nothing was sent. If you have set your email in `profile.js`, it offers to open their email app with the message filled in.

**Option A: Formspree (free tier)**
1. Sign up at [formspree.io](https://formspree.io) and create a new form.
2. Copy its endpoint, which looks like `https://formspree.io/f/xxxxxxxx`.
3. Paste it into `js/data/profile.js`:
   ```js
   contact: { form: { endpoint: "https://formspree.io/f/xxxxxxxx", extraFields: {} } }
   ```

**Option B: Web3Forms (free tier)**
1. Get a free access key at [web3forms.com](https://web3forms.com).
2. Set:
   ```js
   contact: { form: { endpoint: "https://api.web3forms.com/submit", extraFields: { access_key: "YOUR_KEY" } } }
   ```

Free tiers have monthly submission limits that can change, so check the current limits on the provider's pricing page. Test once after publishing by sending yourself a message.

---

## 7. Put it on GitHub

**Method 1: Git (recommended, makes updates easy)**

1. Create a free account at [github.com](https://github.com) and install [Git](https://git-scm.com/downloads).
2. On GitHub click **New repository**. Name it **`your-username.github.io`** (replace with your exact GitHub username) to get the clean address `https://your-username.github.io`. Set it to **Public**. Do not add a README (you already have one). Click **Create repository**.
3. In VS Code open the `portfolio` folder, open the terminal (Ctrl+`) and run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/your-username/your-username.github.io.git
   git push -u origin main
   ```
   GitHub will ask you to sign in the first time.

**Method 2: No Git, browser only**
On the new repository page click **uploading an existing file**, drag in everything from inside the `portfolio` folder (including the `css`, `js` and `assets` folders and the `.nojekyll` file), and click **Commit changes**. If the hidden `.nojekyll` file does not upload, that is fine for this site.

## 8. Publish free with GitHub Pages

1. In your repository open **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait one to two minutes. The page shows your live address: `https://your-username.github.io`.

If you named the repository something else (for example `portfolio`), the address becomes `https://your-username.github.io/portfolio/`. The site uses relative paths, so it works either way.

After publishing, add `<link rel="canonical" href="https://your-username.github.io/">` in the `<head>` of `index.html` (there is a comment showing where).

## 9. Update the live site later

Edit a data file or swap an image in VS Code, check it with Live Server, then:

```bash
git add .
git commit -m "Add new project"
git push
```

The live site refreshes in a minute or two. If you used Method 2, open the file on GitHub, click the pencil icon, edit, and commit, or upload the replacement file.

## 10. Free hosting limits to know about

At the time of writing, GitHub Pages (free) means:

- The site must be **static** (this one is). No server code or databases.
- The repository must be **public** on the free plan, so anyone can read your source code. Never put private data in it.
- There are soft limits of roughly 1 GB of site size and 100 GB of bandwidth per month, which is far more than a portfolio needs. Compress images (free tool: [squoosh.app](https://squoosh.app)) to keep pages fast.
- Your address ends in `github.io`. A custom domain is optional and is the only thing that costs money.

Check GitHub's current terms for details. Netlify, Cloudflare Pages and Vercel also offer free static hosting if you prefer them: just upload the same folder.

---

## 11. Technical notes

- **Stack:** HTML, CSS and vanilla JavaScript. React was not used because it adds a build step and tooling for no benefit on a site this size. Content is already separated into data files for easy editing.
- **No required libraries or paid services.** Icons are inline SVG. The only outside request is the free Google Fonts stylesheet. If it is blocked, the site falls back to system fonts.
- **Accessibility:** skip link, keyboard-friendly menus and dialogs, visible focus, labelled form fields, and reduced-motion support.
- **Theme:** dark by default, with a light toggle that is remembered in the browser. Colors are CSS variables at the top of `css/styles.css`.
- **Buttons that cannot work yet** (for example a repository link you have not added) show a short notice instead of doing nothing or opening the wrong page.
