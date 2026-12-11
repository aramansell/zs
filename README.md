# Slide Show Guide — Easy Google Slides Lessons

A calm, accessible, step-by-step website designed to help a student with Down Syndrome learn how to create, design, and present slide shows in Google Drive and Google Slides.

## Features
- **6 Top Category Tabs** progressing from absolute basics to helpful extras (39 short lessons total):
  1. **Getting Started** (7 lessons) — What a slide show is, opening Google Drive, making & naming a file, auto-save, finding files, and folders.
  2. **Slides & Words** (7 lessons) — Typing titles and names, adding slides, layouts, text size, bold & color, and bullet lists.
  3. **Pictures & Shapes** (7 lessons) — Web images, uploading photos, moving, corner-resizing, shapes, paint bucket colors, and text boxes.
  4. **Make It Look Great** (6 lessons) — Undo, themes, background colors, picture borders, reordering, and deleting extra slides.
  5. **Cool Extras** (6 lessons) — Smooth slide transitions, pop-in animations, YouTube videos, links, simple tables, and speaker notes.
  6. **Present & Share** (6 lessons) — Full-screen slideshow, arrow keys, `Esc`, sharing, reading comments, and saving a PDF.
- **Built-in Accessibility**:
  - High-legibility `Lexend` font, warm cream background, ≥ 48px touch targets, and clear visual UI mockups with callout rings.
  - **Text Size** toggle (`A`, `A+`, `A++`).
  - **Read Aloud** button for whole lessons or single steps with **Slow** / **Normal** voice speed (using the browser's Web Speech API).
  - Step checkboxes, **Try It Now!** Google Drive launch button, encouraging **Quick Check** questions, and collapsible **Tip for Teachers & Helpers**.
  - Automatic progress saving in the browser (`localStorage`), plus URL hash deep-linking (`#tab=...&lesson=...`).

## Publish on GitHub Pages
This site uses plain HTML, CSS, and JavaScript with relative paths and a `.nojekyll` file, so no build step is needed:

1. Push all files (`index.html`, `styles.css`, `visuals.js`, `lessons.js`, `app.js`, `.nojekyll`, `README.md`) to your GitHub repository.
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your branch (e.g. `main`) and folder **`/ (root)`**, then click **Save**.
5. After about a minute, your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Editing or Adding Lessons
All categories and lessons live in [`lessons.js`](lessons.js). Each lesson has a `title`, `level` (`starter`, `growing`, or `pro`), `goal`, `visual` config (rendered by [`visuals.js`](visuals.js)), `steps`, `practice`, `quickCheck`, and `helperTip`.
