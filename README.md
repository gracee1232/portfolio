# Gracee Patidar — Portfolio Website

A responsive, editorial portfolio built for **Gracee Patidar** (Social Media Executive | Content Creator | Video Content Specialist).

## Files Included
- `index.html` — Complete website structure across all 8 sections (Hero, About Me, My Experience, My Instagram Journey + 4 Instagram Reels, My Creative Work, My Skills, My Creative Process, and Contact).
- `styles.css` — Editorial off-white (`#F7F5F0`), charcoal (`#1C1D1B`), and muted sage green (`#7A8B7B`) design system with responsive mobile/tablet/desktop layouts.
- `script.js` — Subtle scroll reveal animations, gallery category filtering, local media preview on placeholders, copy-email button, and contact form `mailto:` integration.

## How to Preview Locally

### Option 1: Quick Browser Preview
Open `index.html` directly in Chrome, Safari, or Edge.

### Option 2: Local Development Server (Recommended)
Run the following command inside this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## How to Add Your Real Photos & Videos

1. **Instant Local Test**: Click any **"Preview Photo / Preview Media / Preview File"** button on the placeholders in your browser to see how your real images or videos look immediately. *(Note: Local file previews are temporary in your browser session.)*
2. **Permanent Replacement**:
   - Create an `assets/images/` (and `assets/videos/`) folder inside this project.
   - Save your files there (for example, `assets/images/gracee-profile.jpg`).
   - In `index.html`, find the matching placeholder `<div class="placeholder-inner">...</div>` and replace it with an `<img>` or `<video>` tag using `class="uploaded-media"`:

```html
<img src="assets/images/gracee-profile.jpg" alt="Gracee Patidar" class="uploaded-media" />
```

Or for a video clip:

```html
<video src="assets/videos/computer-shop-shoot.mp4" controls playsinline class="uploaded-media"></video>
```

Also remember to update the **"Visit My Instagram Reels"** button in the Instagram section with your main Instagram profile URL (`https://www.instagram.com/your_handle/`) if you want it to point to your profile page instead of Reel 01.

## How to Publish Online (Free)

### Option A: Netlify Drop (Fastest — No Coding Tools Needed)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop this entire project folder into the browser window.
3. Netlify will immediately give you a live public URL to share on your resume and LinkedIn.

### Option B: GitHub Pages
1. Create a new GitHub repository and upload `index.html`, `styles.css`, `script.js`, and your `assets/` folder.
2. Go to **Settings → Pages → Deploy from a branch (`main` / root)**.
3. Your portfolio will be live at `https://<your-username>.github.io/<repo-name>/`.
