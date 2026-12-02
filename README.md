# SVG practice

Hands-on practice for the SVG lesson in The Odin Project, Intermediate HTML and CSS course.

The lesson has no coding assignment of its own. This repo is where its ideas get tried out for real, one step per commit. Open `index.html` in a browser.

## What is in here

1. **A first SVG.** The lesson's own example, commented line by line.
2. **The basic shapes.** `line`, `rect`, `circle`, `ellipse` and `polygon` on one shared grid.
3. **A potjie.** A three-legged pot over a fire, drawn only from those shapes.
4. **viewBox.** The same potjie at three sizes, then three viewBox windows onto it. The copies are `use` elements, not pasted code.
5. **Fill and stroke.** Dashes, dots, and where a stroke really sits.
6. **Linked SVGs.** `potjie.svg` through an `img` tag and as a CSS background.
7. **CSS and JavaScript.** A button puts the fire out and another adds steam. The inline potjie changes and the linked one cannot.
8. **Reading a real one.** The GTHD logo file, taken apart.

## Things worth remembering

- The y axis points down. `0,0` is the top left.
- Shapes are painted in the order they are written. There is no `z-index`.
- Leave `fill` off and a shape is black. Leave `stroke` off and a line is invisible.
- A CSS rule beats a `fill="..."` attribute on the shape.
- JavaScript must create SVG elements with `createElementNS`. Plain `createElement("circle")` makes something that never draws.
- Link an SVG by default. Inline it only when the page needs to style or change what is inside.

## Files

- `index.html`, `style.css`, `script.js` are the page.
- `potjie.svg` is the hand-written drawing as a standalone file.
- `gthd-lockup-primary.svg` is the GTHD logo.
