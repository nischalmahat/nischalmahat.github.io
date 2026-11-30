# Publishing this website on GitHub Pages (free)

All links in this website are relative, so it works at
`https://USERNAME.github.io/REPOSITORY/` or at `https://USERNAME.github.io/` without changes.

## Option A: the simple way (website in the browser, no software)

1. Create a free account at https://github.com and verify your email.
2. Click the **+** at the top right, then **New repository**.
3. Repository name: choose one.
   - For a short address, name it exactly `USERNAME.github.io` (your username, then `.github.io`).
     The site will be at `https://USERNAME.github.io/`.
   - Any other name (for example `portfolio`) gives `https://USERNAME.github.io/portfolio/`.
4. Set it to **Public** (free Pages needs a public repository). Do not tick any "Add a README" boxes. Click **Create repository**.
5. Unzip `NM_website_github.zip` on your computer.
6. On the new repository page click **uploading an existing file**.
7. Open the unzipped folder and drag **everything inside it** (not the folder itself) into the browser window.
   `index.html` must be at the top level of the repository, not inside another folder.
   Hidden files such as `.nojekyll` may not be selectable on some systems. That is fine, the site works without it.
8. Wait for the upload to finish (the site has many files, so this can take a minute or two).
   If GitHub says there are too many files for one upload, upload in 2 or 3 batches (for example `assets` first, then the rest).
9. Write a commit message such as `Add website` and click **Commit changes**.

## If the website looks like plain text with no design

This means the `css` and `js` folders are not in your repository. It is not a path problem.
GitHub's browser upload accepts only about 100 files at a time, so a single drag of the whole site can silently skip folders.

1. Open `https://YOUR-USERNAME.github.io/css/style.css` (or `/REPOSITORY/css/style.css`).
   If you see a 404 page, the folder is missing.
2. In your repository click **Add file**, then **Upload files**.
3. Upload in separate batches, each under 100 files, and commit after each batch:
   - batch 1: the `css` and `js` folders
   - batch 2: the `assets/documents` folder
   - batch 3: `assets/images` (split further if it is still more than 100 files)
   - batch 4: all the `.html` files and the other files in the top level
4. On the repository main page you should now see these at the top level: `css`, `js`, `assets`, `my-photo`, `index.html`, `projects.html`, `kp-research.html` and the other pages.
5. Wait 1 to 3 minutes and hard refresh with Ctrl+Shift+R.

The easier way for many files is GitHub Desktop (free): add the unzipped folder as a repository, click **Commit**, then **Push**. It uploads every file in one go.

## Turn on GitHub Pages

1. In the repository click **Settings**.
2. In the left menu click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Under **Branch**, choose **main** and the folder **/ (root)**, then click **Save**.
5. Wait 1 to 3 minutes and refresh the Pages screen. A box appears with your live address.
6. Open the address. Your home page should load.

## Option B: Git on your computer (better for later updates)

```bash
cd path/to/unzipped/website-folder
git init
git add .
git commit -m "Add website"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Then do the "Turn on GitHub Pages" steps above. To update the site later:

```bash
git add .
git commit -m "Update projects"
git push
```

## Adding your profile photo

Put one photo named `photo.jpg` in the `my-photo` folder (`photo.png`, `photo.jpeg` and `photo.webp` also work).
File names on GitHub are **case sensitive**: `photo.jpg` works, `Photo.JPG` may not.
In the browser: open the `my-photo` folder in your repository, click **Add file**, **Upload files**, then commit.
You can also make the repository public without the photo. The round "N" badge shows instead.

## Updating or fixing a page later

- Click a file in the repository, then the pencil icon to edit it in the browser, then **Commit changes**.
- The site updates 1 to 3 minutes after each commit. If you do not see a change, hard refresh with Ctrl+Shift+R.

## Things to know

- **Case matters.** GitHub's servers are case sensitive. `Gallery.jpg` and `gallery.jpg` are different files. Keep file names the same as in the HTML.
- **Avoid spaces in file names.** Use hyphens, for example `my-certificate.pdf`.
- **Size limits.** Keep each file under 25 MB when uploading in the browser, and the whole site under 1 GB. Compress large photos and videos.
- **Everything is public.** Do not upload anything private (ID numbers, phone numbers you do not want shown, unpublished data you want to keep secret).
  Your research documents and code on the workflow page become publicly downloadable.
- **Custom domain (optional).** Pages > Custom domain lets you use a domain you buy later, such as `nischalmahat.com`.
- **If the site shows a 404 page.** Check that `index.html` is at the top level of the repository, that the branch in Settings > Pages is `main` with `/ (root)`, and wait a few minutes.
- **If the style looks broken.** Hard refresh, and check that the `css` and `js` folders uploaded completely.

## Sharing it

Put your live address in your CV, your email signature and your MSc application forms.

## Search engines and link previews

The site is ready to be found by Google and to show a preview card when the link is shared.

- `robots.txt` allows every page to be crawled and points to `sitemap.xml`.
- `sitemap.xml` lists the 8 public pages. When you add a new page, add a `<url>` block for it and change `<lastmod>` to the date of the change.
- Every page has a title, a description, a canonical link, and Open Graph and Twitter Card tags.
  The preview pictures are in `assets/images/social/` (1200 x 630 px).
- `articles.html` is kept out of Google on purpose (`noindex`) because its articles are not written yet.
  When you publish articles, delete the line `<meta name="robots" content="noindex, follow">` in that file,
  add the page to the menu and footer, and add it to `sitemap.xml`.
- `404.html` is also `noindex`. That is normal for an error page.

After the site is live:

1. **Google:** go to https://search.google.com/search-console, add the property `https://nischalmahat.github.io/`
   (URL prefix), verify it with the HTML tag method (paste the tag into the `<head>` of `index.html`), then open
   **Sitemaps** and submit `sitemap.xml`. Indexing usually takes a few days to a few weeks.
2. **Bing** (also feeds DuckDuckGo and some AI search tools): https://www.bing.com/webmasters, you can import the site from Google Search Console.
3. **LinkedIn preview:** paste a page address into https://www.linkedin.com/post-inspector/ to check the card.
   If LinkedIn shows an old preview, inspecting the page again refreshes it.
4. **WhatsApp** caches previews for a while. If an old preview shows, add `?v=2` to the end of the link once.

## Your social links (Contact page)

GitHub and email are shown. LinkedIn, YouTube and Instagram are hidden inside a comment in `contact.html`
so there are no dead links. To show one, paste your real profile address in place of `PASTE-URL-HERE` and move
that line above the comment. If you add LinkedIn, also add it to the `"sameAs"` list in the
`<script type="application/ld+json">` block of `index.html` and `contact.html`.
