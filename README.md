# Devang Pradeep portfolio

Static HTML, CSS and JavaScript. No build, package installation or external asset requests.

## Preview

First open http://127.0.0.1:8173/ on the laptop. If the portfolio loads, reuse that server. Starting it again will produce an “Address already in use” error.

If the browser reports a refused connection, run the following from this directory with Python 3 and keep the terminal open.

```sh
python3 -m http.server 8173 --bind 127.0.0.1
```

Open http://127.0.0.1:8173/ and stop the server with Ctrl+C. The server makes the entire directory available locally.

## Check

- Run `node --check theme.js` if Node is installed.
- Open a fresh browser profile. Check that the theme matches the OS. Tab to the half-circle button, press Enter and reload. The selected theme should remain. Clear the site's local storage to resume following the OS.
- Test at 320, 390, 860 and 1440 CSS pixels. Check for horizontal scrolling and readable project illustrations.
- Tab from the address bar to reveal the skip link. Press Enter to reach the main content. Check Work, Experience, Contact and Back to top with the keyboard.
- Check the LinkedIn and GitHub destinations before publishing.

Edit copy, links and the inline SVG in index.html. Project examples use fictional data. Keep theme.js before the stylesheet so the browser applies the stored theme before painting.
