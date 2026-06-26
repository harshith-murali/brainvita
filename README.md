# Brainvita

A premium vanilla HTML/CSS/JavaScript implementation of Indian Brainvita marble solitaire.

## Features

- Circular Indian Brainvita board with 33 manually positioned graph nodes
- Official jump rules encoded as graph move triples
- Move counter, marble counter, timer, restart, undo, hint, solve, sound toggle, and dark mode
- DFS/backtracking solver running in a Web Worker
- Responsive mobile layout

## Local Demo

Open `index.html` directly or serve the folder:

```sh
python3 -m http.server 5173
```

Then visit `http://localhost:5173/`.
