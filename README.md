# ZEPHON ENTERPRISES — Website

## GitHub Pages Deployment

### Setup

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Set Source to **Deploy from a branch**
4. Choose branch: `main`, folder: `/ (root)`
5. Save — your site will be live at `https://yourusername.github.io/repo-name/`

### Clean URLs

URLs are structured as `domain.com/ios/`, `domain.com/policy/` etc. (not `.html`).

This works because:
- Every page is `page-name/index.html`
- GitHub Pages serves `index.html` automatically when a folder is requested
- The `404.html` handles any edge-case redirects

### Custom Domain

1. Add a `CNAME` file to the repo root with your domain: `yourdomain.com`
2. Configure DNS: add a CNAME record pointing to `yourusername.github.io`
3. Enable HTTPS in GitHub Pages settings

### File Structure

```
/
├── index.html          → Home (domain.com/)
├── style.css           → Global styles
├── main.js             → Interactivity (burger, modal, scroll)
├── components.js       → Shared header + footer injection
├── 404.html            → Error page
├── .nojekyll           → Disable Jekyll processing
├── ios/
│   └── index.html      → iOS Development (domain.com/ios/)
├── android/
│   └── index.html      → Android Development (domain.com/android/)
├── publishing/
│   └── index.html      → App Publishing (domain.com/publishing/)
├── about/
│   └── index.html      → About Us (domain.com/about/)
├── team/
│   └── index.html      → Our Team (domain.com/team/)
├── contacts/
│   └── index.html      → Contacts (domain.com/contacts/)
└── policy/
    └── index.html      → Privacy Policy (domain.com/policy/)
```
