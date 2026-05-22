# KOORA LIVE Privacy Policy Page

Static privacy policy page ready for GitHub Pages.

## Files

- `index.html` - the page GitHub Pages opens by default.
- `privacy-policy.css` - Ocean theme styling from `order_00_ocean.json`.
- `privacy-policy.js` - theme toggle, scroll progress, reveal effects, and table-of-contents highlighting.
- `.nojekyll` - tells GitHub Pages to serve files directly.

## Deploy on GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of this folder, not the whole Flutter project.
3. In GitHub, open `Settings` > `Pages`.
4. Set `Source` to `Deploy from a branch`.
5. Choose the branch, usually `main`, and folder `/root`.
6. Save and wait for GitHub to publish the page.

The page URL will look like:

```text
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/
```

## Local preview

Open `index.html` directly in the browser, or run:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```
