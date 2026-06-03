# Edit in Intercom (TRMNL Help Center)

Chrome extension that adds an **✎ Edit in Intercom** button to articles on
`help.trmnl.com`. Clicking it opens the Intercom editor for that exact article.

## Why

The article ID in the public URL (e.g. `9483539` in
`/en/articles/9483539-google-calendar`) is not the ID the Intercom editor
needs (`9736009`). This extension reads the real content ID and the workspace
app ID from the page's embedded `__NEXT_DATA__` JSON and builds the editor URL.

## Install (unpacked)

1. Open `chrome://extensions`.
2. Enable **Developer mode** (top right).
3. Click **Load unpacked** and select this folder.
4. Visit any article on `help.trmnl.com` — the button appears bottom-right.

## Run tests

```bash
node --test
```

## How it works

- `lib.js` — pure functions: `isArticlePath`, `extractNextData`, `buildEditorUrl`.
- `content.js` — injects the button, watches for client-side navigation, and on
  click fetches the current URL fresh (same-origin) before parsing, so it never
  uses a stale article ID.
