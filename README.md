# Resume website

Live site: https://jameslai0110.github.io/ (`?lang=en` or `?lang=zh` to link a specific language)

## Edit the resume

All text is in `content.js`: `shared` (name, links), `en`, and `zh`. Keep the two languages in the same structure, then run:

```bash
node scripts/check-content.js
```

Wrap code in backticks inside bullets, e.g. `` `git diff` ``.

## Preview locally

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/ (add `?lang=zh` for Chinese).

## Tests

```bash
node --test tests/*.test.js
```

## PDFs

```bash
scripts/build-pdf.sh
```

- `pdf/` — public PDFs (no email or phone), committed and linked from the site.
- `private/` — PDFs with email and phone for job applications. Git-ignored.

Private PDFs need `contact.local.js` (git-ignored). Create it once:

```bash
cp contact.local.example.js contact.local.js   # then fill in email and phone
```

Rebuild the PDFs after every content change.

## Before pushing

```bash
node scripts/check-privacy.js
```

It fails if your email or phone appears in any tracked file or commit, if a commit uses a non-noreply email, or if the private files are not ignored.
