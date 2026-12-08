# Reference design

`Main.dc.html` is the approved portfolio page (with `Nav.dc.html` and `Footer.dc.html` as its shared parts), exported from the design canvas. It loads `pf2.css` and the screenshots in `images/`.

Use it as a visual and copy reference only. The `{{…}}` holes and `<sc-for>` / `<sc-if>` tags are the canvas's template syntax: their data (projects, filters, tools) is in the script at the bottom of `Main.dc.html` and, cleaned up, in `content/site.ts`. Rebuild the page with React, Tailwind and motion as described in `CLAUDE.md`. Don't copy the HTML or the `.pf` classes into the app.
