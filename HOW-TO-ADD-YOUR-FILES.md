# How to Add Your Files to This Website

## Folder structure

```
nischal-mahat-portfolio/
├── index.html, projects.html, certifications.html,
│   gallery.html, contact.html
├── thesis.html                    → full BSc thesis page (opens from Projects)
├── kp-research.html               → Independent Research Project page (opens from Projects)
├── kp-workflow.html               → Complete Workflow page (opens from Projects)
├── css/style.css                  → shared styles for every page
├── css/thesis.css                 → styles used only by thesis.html
├── js/script.js                   → shared behaviour for every page
├── js/thesis.js                   → contents menu, figure zoom, print button on thesis.html
└── assets/
    ├── images/
    │   ├── projects/              → project cover photos
    │   │   └── mrsa-thesis/       → figures used on thesis.html
    │   ├── certificates/          → certificate scans/photos
    │   └── gallery/
    │       ├── thesis-work/
    │       ├── charts/
    │       ├── training-internships/
    │       ├── culture-plates/
    │       ├── klebsiella-amr-pilot/
    │       └── mini-projects/
    └── documents/
        ├── thesis/                → your BSc thesis PDF
        ├── certificates/          → certificate PDFs
        ├── projects/              → project write-ups, reports
        └── articles/              → kept for later (the Articles page is removed for now)
```

Each gallery tab on `gallery.html` is commented with the folder it maps to
(e.g. `<!-- maps to assets/images/gallery/thesis-work/ -->`), so you always
know where a photo for that tab should live.

## Step 1: Add your files on your PC

Drop your photos, scans, and documents into the matching subfolder above.
Keep filenames simple and lowercase with hyphens, e.g.:
`mrsa-sampling-01.jpg`, `molecular-biology-training-certificate.pdf`.

## Step 2: Add a photo to the gallery

Every picture in `gallery.html` is one block like this:

```html
<figure class="g-item">
  <a class="g-media" href="assets/images/gallery/thesis-work/my-photo.jpg">
    <img src="assets/images/gallery/thesis-work/my-photo.jpg" alt="What is in the picture" loading="lazy">
  </a>
  <figcaption>The label people will read</figcaption>
</figure>
```

Copy a block inside the right tab, change the two paths, the `alt` text and the
caption. If a file name has spaces, write each space as `%20` in the path.
The whole picture is always shown (nothing is cropped), the tab counter updates
itself, and clicking opens the full-screen viewer with zoom.
For a chart or other picture on white, use `class="g-item g-chart"`.
When a tab has no pictures it shows "coming soon" by itself.

You can link straight to a tab: `gallery.html#thesis-work`, `gallery.html#charts`,
`gallery.html#training`, `gallery.html#culture-plates`.

## Step 2b: Add your certificate images

Save each certificate as a JPG or PNG in `assets/images/certificates/`
with exactly these names:

| Card | File name |
|---|---|
| Molecular Biology Training | `molecular-biology-training.jpg` |
| Quantitative Methods for Biology | `quantitative-methods-for-biology.jpg` |
| Data Analyst in Python | `data-analyst-in-python.jpg` |
| Applied Statistics with Python | `applied-statistics-with-python.jpg` |
| Molecular Biology Internship | `molecular-biology-internship.jpg` |
| Virtual Research Internship on Bioinformatics | `bioinformatics-research-internship.jpg` |

`.png`, `.jpeg` and `.webp` also work, as long as the name before the dot
matches. Best size: about 1600 px wide (a landscape A4 certificate is about
1600 x 1131 px), under 500 KB. If you only have a PDF, open it and export or
screenshot the page as an image. The image appears in the card above the
description, and visitors can click it to read it full screen. Until a file
exists, that card simply shows no image.

## Step 3: Link to a document (PDF, DOCX, etc.)

On the Projects page, the thesis, research project and workflow cards now open their own pages. Any other "Read more" button still points to `href="#"`.
(On the Certifications page, "Read more" opens the full write-up; the text
lives in the `<dialog>` blocks at the bottom of `certifications.html`.) Once you have a
real write-up saved (e.g. your thesis PDF), point the button at it:

```html
<a href="assets/documents/thesis/mrsa-thesis-full.pdf" class="card-link">Read more</a>
```

This opens the PDF directly in the browser. For a `.docx` file, browsers
will usually download it rather than preview it. That's normal.

## Step 4: Repeat as you go

You don't need to add everything at once. Leave placeholders in place for
sections you haven't finished yet. The site will still work. The "Add
photo" / italic placeholder text just tells you (and only you, since it's
in the code, not obviously flagged to visitors) what's left to fill in.

## A note on visitors seeing placeholders

Right now, unfilled cards say things like "Add a short description of this
project" in italics, and gallery tiles say "Add photo." These are meant for
you while you build the site out. Replace them before sharing the link
publicly, since visitors would otherwise see that placeholder text too.

## The thesis page (thesis.html)

The "Read the thesis" link on the first card in `projects.html` opens
`thesis.html`. The text on that page is taken as it is from
`Bsc thesis for website.docx`. Only the layout is new.

- Figures 1, 3, 4 and 6, the sample size formula and the university logo are
  image files in `assets/images/projects/mrsa-thesis/`. To replace one, save
  the new picture with the same filename.
- Figures 2, 5.1, 5.2, 7 (risk factors), 7 (MDR) and 8 were live Excel charts
  inside the Word file. A browser cannot show those, so they are drawn in the
  page as SVG from the same numbers and colours. To change a value, search
  `thesis.html` for the figure id, for example `id="figure-2"`.
- To correct a sentence, open `thesis.html`, search for the sentence and edit
  it there.
- The "Print or save as PDF" button gives a clean copy without the menu, which
  is handy for sending to a professor.

## Profile photo on the Contact page

Copy one photo of yourself into the `my-photo` folder and name it
`photo.jpg` (`photo.jpeg`, `photo.png` and `photo.webp` also work).
`contact.html` picks it up by itself and shows it as a square at the top of
your profile card. If the folder has no photo, the round "N" badge is shown
instead. There are more notes in `my-photo/READ-ME-photo-instructions.txt`.

## Independent Research Project and Workflow pages

- `kp-research.html` holds your research project text. Edit sentences directly
  in that file. The reference list is at the bottom of the file.
- `kp-workflow.html` explains the computational workflow stage by stage and
  links to the code in the GitHub repository
  (https://github.com/nischalmahat/klebsiella-amr-one-health). The code blocks
  are plain text inside `<pre class="code">`. If you rename or move a file in
  that repository, update its link in `kp-workflow.html` too.
- Figure 1 (the flowchart) is in `assets/images/projects/kp-genomics/` as an
  SVG and a PNG. Both are black and white with no shading.
- The workflow page flowcharts are in `assets/images/projects/kp-workflow/`
  (black and white SVGs, one per stage). To replace one, keep the same file
  name. Both pages use `css/project.css` as well as `thesis.css`.
- The contact form was removed. The Contact page now shows the profile card only.
