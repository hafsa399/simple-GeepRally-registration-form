# SP26 Web Technologies — Week 2, Lecture 2

## In‑class example: Cholistan Jeep Rally Spectator Registration (Forms v1)

This mini project is for **Forms v1**:

- Labels + correct `for`/`id` pairing
- Input types (`email`, `tel`, `date`, `time`, `number`, `select`, `textarea`)
- Constraints (`required`, `min/max`, `minlength/maxlength`, `pattern`)
- Accessibility basics (`fieldset/legend`, `aria-describedby`, keyboard focus)

### Important note (CSS)

Students have **not** studied CSS yet.

The styling in `css/styles.css` is written mainly with **TAG selectors**.  
When you add new fields, **you do NOT need to add any classes**.

**What you must add:**

- `id` on the control
- `for` on the label (same value as the `id`)

### Folder structure

- `index.html` — **starter** (minimum code + TODOs for students)
- `solution.html` — **complete** version
- `css/styles.css` — prewritten styling (tag selectors)
- `js/app.js` — optional helper JS (min date + textarea counter + friendly messages)
- `images/` — local images used by the HTML

### In-class flow (recommended)

1. Open `index.html`.
2. Students complete **TODO‑1..TODO‑3** inside the file:
   - TODO‑1: labels (`for`/`id`)
   - TODO‑2: constraints (required, pattern, min/max, etc.)
   - TODO‑3: accessibility grouping + `aria-describedby`
3. Open `solution.html` for comparison and quick checking.

### Student hint for adding new fields

Copy this pattern:

```html
<div>
  <label for="myField">My field</label>
  <input id="myField" name="myField" type="text" />
  <small id="myFieldHelp">Optional help text</small>
</div>
```

Then, if you use help text, connect it:

```html
<input id="myField" aria-describedby="myFieldHelp" />
```
