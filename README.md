# Brainvita

A premium vanilla HTML/CSS/JavaScript implementation of Indian Brainvita marble solitaire.

## Live Demo

[Play Brainvita](https://brainvita-inky.vercel.app/)

## Features

- Circular Indian Brainvita board with 33 manually positioned graph nodes
- Official jump rules encoded as graph move triples
- Move counter, marble counter, timer, restart, undo, hint, solve, sound toggle, and dark mode
- DFS/backtracking solver running in a Web Worker
- Responsive mobile layout

## How to Play

Select a marble, then choose a highlighted empty hole. A legal move jumps over
one adjacent marble, removes it, and lands in the empty hole. Finish with one
marble remaining to win.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Vercel

## Deployment

The production site is hosted on Vercel. Pushes to `main` are deployed
automatically through the connected GitHub repository.

## Local Demo

Open `index.html` directly or serve the folder:

```sh
python3 -m http.server 5173
```

Then visit `http://localhost:5173/`.

## Project Structure

```text
index.html   Application markup
style.css    Responsive layout and visual design
script.js    Graph, gameplay, solver, sound, and animations
```
