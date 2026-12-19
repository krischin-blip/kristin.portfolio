# Blush Pink Student Portfolio

A static student portfolio built with HTML, CSS, and JavaScript. The starter content uses bracketed fields and labeled placeholders. Personal details, photos, projects, qualifications, social profiles, and contact services can be added in [js/portfolio-data.js](js/portfolio-data.js).

## Run locally in VS Code

1. Open VS Code and choose **File → Open Folder**. Select the folder containing `index.html`.
2. Install the **Live Server** extension from the Extensions panel if needed.
3. Right-click `index.html` and choose **Open with Live Server**. The homepage opens in your browser.

If you have Python 3, you can also run `python -m http.server 8000` in the project folder and open `http://localhost:8000/`. Serve the folder over HTTP during development so resume availability checks can run.

[Live Server extension instructions](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)

## Project layout

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── portfolio-data.js
│   └── script.js
├── assets/
│   ├── favicon.svg
│   ├── documents/
│   │   └── .gitkeep
│   └── images/
│       ├── profile/
│       │   └── .gitkeep
│       ├── projects/
│       │   └── .gitkeep
│       └── certificates/
│           └── .gitkeep
├── README.md
└── .gitignore
```

## Edit your portfolio

Open `js/portfolio-data.js` and enter your information between the quotation marks. Keep the commas between fields and between items in lists. Empty optional fields can be left as `""` or `[]`. Use forward slashes in file paths and match file names exactly, including capitalization. Preview changes in Live Server before publishing.

| Content | Fields to edit |
| --- | --- |
| Name and hero | Fill out `profile.name`, `role`, and `intro`. Set `monogram` to short initials if you want to override the initials derived from your name. |
| Profile photo | Put a compressed portrait in `assets/images/profile/`. Set `profile.image` to its path, such as `assets/images/profile/portrait.webp`, and set `imageAlt` to a short description. |
| About | Fill out the introduction, academic background, professional interests, career goals, and strengths in `about`. Add hobbies if you want to include them. |
| Education | Edit the object in `education` or duplicate it for another entry. Add your school, degree, major, attendance period, and any confirmed achievements. List achievements as quoted items in the `achievements` array. |
| Technical skills | Enter verified skills as quoted items in the relevant arrays. For example, `frontend: ["Your first confirmed skill", "Your second confirmed skill"]`. |
| Projects | Edit an object in `projects`, then duplicate or delete objects to fit your work. Put screenshots in `assets/images/projects/` and fill out the title, description, technologies, image path, and alt text. Add full HTTPS links to the repository and live demo when available. |
| Certificates | Edit an object in `certificates` for each credential. Put images in `assets/images/certificates/`, set the image path and alt text, and add the title, issuer, and date. Use `date` for the display text and optionally `dateISO` for a machine-readable date such as `YYYY-MM-DD`. Add a full credential URL if available. |
| Resume | Add your PDF to `assets/documents/`, set `resume.file` to its relative path, and fill out `summary`. Set `preview: true` to enable a separate browser preview. The host must respond successfully to a HEAD request and serve the file as `application/pdf` before download links appear. |
| Social and email | Enter the public email address and full profile URLs in `contact`. Leave Facebook blank if you prefer to omit it. Add entries to `otherLinks` with the shape `{ label: "Profile label", url: "https://example.com/profile" }`. |
| Page metadata | Add a short `seo.description`, your published `seo.siteUrl`, and an optional `seo.socialImage`. Use the complete published site URL ending in a slash when using a relative social image path. |

The favicon and the default page metadata live in `index.html`. Once you publish, update the static `<title>`, description, and Open Graph tags there for crawlers that read HTML without executing JavaScript. You can add static `og:url` and `og:image` tags using the published absolute URLs. Replace `assets/favicon.svg` or update its path in `index.html` to use a custom favicon.

## Optional GitHub integration

1. Set `github.username` to your own GitHub username. This also fills the GitHub social link when `contact.github` is empty.
2. Set `github.showRepositories` to `true` to show recent public repositories below your curated project cards.
3. Set `github.maxRepositories` to a number from 1 to 12. GitHub may rate-limit public requests. If the request fails, the site links to your GitHub profile.

## Enable message delivery

1. Create a form with a contact form provider or a small backend you control.
2. Set `contact.formEndpoint` to its public HTTPS submission URL. A same-origin relative endpoint also works when the server handles POST requests.
3. Configure the endpoint to accept a URL-encoded POST with the fields `name`, `email`, `subject`, and `message`. For a different origin, the provider must allow requests from your portfolio origin.
4. Return HTTP `204` or a successful JSON response with `{"success": true}` or `{"ok": true}` only after the service accepts the message. The portfolio displays an error if the service rejects the submission or cannot confirm receipt.
5. Send a test message from the published site and confirm receipt. Keep private API keys and mail credentials on the backend.

The starter form explains that delivery is unavailable and disables submission until a compatible endpoint is configured. GitHub Pages serves the form and its JavaScript, while the endpoint handles delivery.

## Deploy to a new GitHub Pages repository

1. Create a new GitHub repository for this project.
2. Upload the contents of this folder to the repository root, with `index.html` at the top level. Commit your files to the publishing branch, usually `main`.
3. Go to **Settings → Pages**. Choose **Deploy from a branch**, select the publishing branch and **/ (root)**, and save.
4. Open the published project URL shown under Pages. Check the homepage, section links, image paths, and any integrations you enabled.

Local assets use relative URLs so they work under a repository subdirectory. Google Fonts supplies Playfair Display and Poppins, with local system fallbacks when the fonts are unavailable.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
