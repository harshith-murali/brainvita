"use strict";

const POSITIONS = [
  { id: "p0", x: 38.3, y: 13.2, gx: -1, gy: -3 }, { id: "p1", x: 50, y: 11.1, gx: 0, gy: -3 }, { id: "p2", x: 61.7, y: 13.2, gx: 1, gy: -3 },
  { id: "p3", x: 38.3, y: 25.4, gx: -1, gy: -2 }, { id: "p4", x: 50, y: 23.2, gx: 0, gy: -2 }, { id: "p5", x: 61.7, y: 25.4, gx: 1, gy: -2 },
  { id: "p6", x: 13.2, y: 38.3, gx: -3, gy: -1 }, { id: "p7", x: 25.4, y: 38.3, gx: -2, gy: -1 }, { id: "p8", x: 38.3, y: 38.3, gx: -1, gy: -1 },
  { id: "p9", x: 50, y: 36.1, gx: 0, gy: -1 }, { id: "p10", x: 61.7, y: 38.3, gx: 1, gy: -1 }, { id: "p11", x: 74.6, y: 38.3, gx: 2, gy: -1 }, { id: "p12", x: 86.8, y: 38.3, gx: 3, gy: -1 },
  { id: "p13", x: 11.1, y: 50, gx: -3, gy: 0 }, { id: "p14", x: 23.2, y: 50, gx: -2, gy: 0 }, { id: "p15", x: 36.1, y: 50, gx: -1, gy: 0 },
  { id: "p16", x: 50, y: 50, gx: 0, gy: 0 }, { id: "p17", x: 63.9, y: 50, gx: 1, gy: 0 }, { id: "p18", x: 76.8, y: 50, gx: 2, gy: 0 }, { id: "p19", x: 88.9, y: 50, gx: 3, gy: 0 },
  { id: "p20", x: 13.2, y: 61.7, gx: -3, gy: 1 }, { id: "p21", x: 25.4, y: 61.7, gx: -2, gy: 1 }, { id: "p22", x: 38.3, y: 61.7, gx: -1, gy: 1 },
  { id: "p23", x: 50, y: 63.9, gx: 0, gy: 1 }, { id: "p24", x: 61.7, y: 61.7, gx: 1, gy: 1 }, { id: "p25", x: 74.6, y: 61.7, gx: 2, gy: 1 }, { id: "p26", x: 86.8, y: 61.7, gx: 3, gy: 1 },
  { id: "p27", x: 38.3, y: 74.6, gx: -1, gy: 2 }, { id: "p28", x: 50, y: 76.8, gx: 0, gy: 2 }, { id: "p29", x: 61.7, y: 74.6, gx: 1, gy: 2 },
  { id: "p30", x: 38.3, y: 86.8, gx: -1, gy: 3 }, { id: "p31", x: 50, y: 88.9, gx: 0, gy: 3 }, { id: "p32", x: 61.7, y: 86.8, gx: 1, gy: 3 }
];

const MOVE_TRIPLES = [
  ["p0", "p1", "p2"], ["p0", "p3", "p8"], ["p1", "p4", "p9"], ["p2", "p1", "p0"], ["p2", "p5", "p10"],
  ["p3", "p4", "p5"], ["p3", "p8", "p15"], ["p4", "p9", "p16"], ["p5", "p4", "p3"], ["p5", "p10", "p17"],
  ["p6", "p7", "p8"], ["p6", "p13", "p20"], ["p7", "p8", "p9"], ["p7", "p14", "p21"],
  ["p8", "p9", "p10"], ["p8", "p7", "p6"], ["p8", "p15", "p22"], ["p8", "p3", "p0"],
  ["p9", "p10", "p11"], ["p9", "p8", "p7"], ["p9", "p16", "p23"], ["p9", "p4", "p1"],
  ["p10", "p11", "p12"], ["p10", "p9", "p8"], ["p10", "p17", "p24"], ["p10", "p5", "p2"],
  ["p11", "p10", "p9"], ["p11", "p18", "p25"], ["p12", "p11", "p10"], ["p12", "p19", "p26"],
  ["p13", "p14", "p15"], ["p14", "p15", "p16"], ["p15", "p16", "p17"], ["p15", "p14", "p13"], ["p15", "p22", "p27"], ["p15", "p8", "p3"],
  ["p16", "p17", "p18"], ["p16", "p15", "p14"], ["p16", "p23", "p28"], ["p16", "p9", "p4"],
  ["p17", "p18", "p19"], ["p17", "p16", "p15"], ["p17", "p24", "p29"], ["p17", "p10", "p5"],
  ["p18", "p17", "p16"], ["p19", "p18", "p17"],
  ["p20", "p21", "p22"], ["p20", "p13", "p6"], ["p21", "p22", "p23"], ["p21", "p14", "p7"],
  ["p22", "p23", "p24"], ["p22", "p21", "p20"], ["p22", "p27", "p30"], ["p22", "p15", "p8"],
  ["p23", "p24", "p25"], ["p23", "p22", "p21"], ["p23", "p28", "p31"], ["p23", "p16", "p9"],
  ["p24", "p25", "p26"], ["p24", "p23", "p22"], ["p24", "p29", "p32"], ["p24", "p17", "p10"],
  ["p25", "p24", "p23"], ["p25", "p18", "p11"], ["p26", "p25", "p24"], ["p26", "p19", "p12"],
  ["p27", "p28", "p29"], ["p27", "p22", "p15"], ["p28", "p23", "p16"], ["p29", "p28", "p27"], ["p29", "p24", "p17"],
  ["p30", "p31", "p32"], ["p30", "p27", "p22"], ["p31", "p28", "p23"], ["p32", "p31", "p30"], ["p32", "p29", "p24"]
];

const MARBLE_STYLES = [
  "radial-gradient(circle at 38% 35%, #9cf2ff, #2285ce 54%, #073d75 100%)",
  "radial-gradient(circle at 38% 35%, #ffd6e7, #d94783 55%, #75163f 100%)",
  "radial-gradient(circle at 38% 35%, #f4ffd4, #72bf44 54%, #28651f 100%)",
  "radial-gradient(circle at 38% 35%, #ffe5a3, #f0a52d 54%, #8c420d 100%)",
  "radial-gradient(circle at 38% 35%, #ded9ff, #7164d9 54%, #2c2578 100%)"
];

const boardEl = document.getElementById("board");
const moveCountEl = document.getElementById("moveCount");
const marbleCountEl = document.getElementById("marbleCount");
const timerEl = document.getElementById("timer");
const messageEl = document.getElementById("message");
const solutionStatusEl = document.getElementById("solutionStatus");
const progressFillEl = document.getElementById("progressFill");
const overlayEl = document.getElementById("overlay");
const overlayKickerEl = document.getElementById("overlayKicker");
const overlayTitleEl = document.getElementById("overlayTitle");
const overlayTextEl = document.getElementById("overlayText");
const solverLoaderEl = document.getElementById("solverLoader");
const confettiCanvas = document.getElementById("confettiCanvas");

const indexById = new Map(POSITIONS.map((node, index) => [node.id, index]));
const posById = new Map(POSITIONS.map((node) => [node.id, node]));
const idByGrid = new Map(POSITIONS.map((node) => [`${node.gx},${node.gy}`, node.id]));
const symmetryMaps = createSymmetryMaps();
const graphMoves = MOVE_TRIPLES.map(([from, over, to]) => ({
  from,
  over,
  to,
  fromIndex: indexById.get(from),
  overIndex: indexById.get(over),
  toIndex: indexById.get(to)
}));
const movesFrom = graphMoves.reduce((map, move) => {
  if (!map.has(move.from)) map.set(move.from, []);
  map.get(move.from).push(move);
  return map;
}, new Map());

const state = {
  occupied: new Set(),
  selected: null,
  undoStack: [],
  moveCount: 0,
  startedAt: null,
  elapsedBeforePause: 0,
  timerId: null,
  busy: false,
  sound: true,
  hintMove: null,
  solution: [],
  solutionAbort: false
};

const marbleEls = new Map();
const holeEls = new Map();
let audioContext = null;

function createBoard() {
  boardEl.innerHTML = "";
  holeEls.clear();
  marbleEls.clear();

  POSITIONS.forEach((node) => {
    const hole = document.createElement("button");
    hole.className = "hole";
    hole.type = "button";
    hole.dataset.id = node.id;
    hole.style.left = `${node.x}%`;
    hole.style.top = `${node.y}%`;
    hole.setAttribute("aria-label", `Hole ${node.id}`);
    hole.addEventListener("click", () => onHoleClick(node.id));
    boardEl.appendChild(hole);
    holeEls.set(node.id, hole);
  });
}

function newGame() {
  state.occupied = new Set(POSITIONS.map((node) => node.id));
  state.occupied.delete("p16");
  state.selected = null;
  state.undoStack = [];
  state.moveCount = 0;
  state.elapsedBeforePause = 0;
  state.startedAt = null;
  state.busy = false;
  state.hintMove = null;
  state.solution = [];
  state.solutionAbort = false;
  hideOverlay();
  stopTimer();
  clearConfetti();
  render();
  setMessage("Select a marble to begin.");
  setSolverStatus("Ready", 0);
}

function render() {
  clearHighlights();
  renderMarbles();
  updateStats();
  highlightSelected();
}

function renderMarbles() {
  for (const [id, marble] of [...marbleEls.entries()]) {
    if (!state.occupied.has(id)) {
      marble.remove();
      marbleEls.delete(id);
    }
  }

  state.occupied.forEach((id) => {
    const pos = posById.get(id);
    let marble = marbleEls.get(id);
    if (!marble) {
      marble = document.createElement("button");
      marble.className = "marble";
      marble.type = "button";
      marble.dataset.id = id;
      marble.setAttribute("aria-label", `Marble ${id}`);
      marble.style.setProperty("--marble", MARBLE_STYLES[indexById.get(id) % MARBLE_STYLES.length]);
      marble.addEventListener("click", (event) => {
        event.stopPropagation();
        onMarbleClick(id);
      });
      boardEl.appendChild(marble);
      marbleEls.set(id, marble);
    }
    marble.style.left = `${pos.x}%`;
    marble.style.top = `${pos.y}%`;
    marble.classList.toggle("selected", state.selected === id);
    marble.classList.toggle("hint-source", state.hintMove?.from === id);
  });
}

function updateStats() {
  moveCountEl.textContent = String(state.moveCount);
  marbleCountEl.textContent = String(state.occupied.size);
  document.getElementById("undoBtn").disabled = state.undoStack.length === 0 || state.busy;
}

function onMarbleClick(id) {
  if (state.busy) return;
  if (!state.occupied.has(id)) return;

  if (state.selected === id) {
    state.selected = null;
    state.hintMove = null;
    render();
    setMessage("Selection cleared.");
    return;
  }

  const legal = getLegalMovesFrom(id);
  state.selected = id;
  state.hintMove = null;
  render();
  if (legal.length) {
    setMessage("Choose a glowing destination.");
  } else {
    setMessage("That marble has no legal jump.");
  }
}

function onHoleClick(id) {
  if (state.busy || !state.selected) return;
  const move = getLegalMovesFrom(state.selected).find((candidate) => candidate.to === id);
  if (!move) return;
  executeMove(move, { recordUndo: true, checkGame: true });
}

function getLegalMovesFrom(id, occupied = state.occupied) {
  return (movesFrom.get(id) || []).filter((move) =>
    occupied.has(move.from) && occupied.has(move.over) && !occupied.has(move.to)
  );
}

function getAllLegalMoves(occupied = state.occupied) {
  return graphMoves.filter((move) => occupied.has(move.from) && occupied.has(move.over) && !occupied.has(move.to));
}

function executeMove(move, options = {}) {
  const { recordUndo = true, checkGame = true, silent = false } = options;
  if (state.busy) return false;
  if (!isMoveLegal(move)) return false;

  if (!state.startedAt) startTimer();
  state.busy = true;
  state.hintMove = null;

  if (recordUndo) {
    state.undoStack.push({
      occupied: new Set(state.occupied),
      moveCount: state.moveCount,
      elapsed: getElapsedMs()
    });
  }

  const fromEl = marbleEls.get(move.from);
  const overEl = marbleEls.get(move.over);
  const toPos = posById.get(move.to);
  state.selected = null;
  clearHighlights();

  if (fromEl) {
    fromEl.style.left = `${toPos.x}%`;
    fromEl.style.top = `${toPos.y}%`;
  }
  if (overEl) overEl.classList.add("removing");
  if (!silent) playTone(360, 0.05, 0.045);

  window.setTimeout(() => {
    state.occupied.delete(move.from);
    state.occupied.delete(move.over);
    state.occupied.add(move.to);
    state.moveCount += 1;
    state.busy = false;
    render();
    if (checkGame) checkGameState();
  }, 360);

  return true;
}

function isMoveLegal(move, occupied = state.occupied) {
  return occupied.has(move.from) && occupied.has(move.over) && !occupied.has(move.to);
}

function undo() {
  if (state.busy || !state.undoStack.length) return;
  const previous = state.undoStack.pop();
  state.occupied = previous.occupied;
  state.moveCount = previous.moveCount;
  state.elapsedBeforePause = previous.elapsed;
  state.startedAt = performance.now();
  state.selected = null;
  state.hintMove = null;
  hideOverlay();
  render();
  setMessage("Move undone.");
  setSolverStatus("Ready", 0);
}

function showHint() {
  if (state.busy) return;
  const moves = getAllLegalMoves();
  if (!moves.length) {
    checkGameState();
    return;
  }
  const centered = moves
    .slice()
    .sort((a, b) => distanceToCenter(a.to) - distanceToCenter(b.to) || distanceToCenter(a.from) - distanceToCenter(b.from));
  state.hintMove = centered[0];
  state.selected = state.hintMove.from;
  render();
  setMessage("Hint highlighted. Jump into the golden target.");
  playTone(620, 0.04, 0.035);
}

function highlightSelected() {
  if (!state.selected) return;
  getLegalMovesFrom(state.selected).forEach((move) => holeEls.get(move.to)?.classList.add("valid"));
}

function clearHighlights() {
  holeEls.forEach((hole) => hole.classList.remove("valid", "hint-target"));
  marbleEls.forEach((marble) => marble.classList.remove("hint-source"));
  if (state.hintMove) {
    holeEls.get(state.hintMove.to)?.classList.add("hint-target");
  }
}

function checkGameState() {
  const marbles = state.occupied.size;
  const moves = getAllLegalMoves();
  if (marbles === 1) {
    stopTimer();
    playTone(760, 0.16, 0.08);
    launchConfetti();
    showOverlay("Victory", "You solved Brainvita", `Completed in ${state.moveCount} moves and ${formatTime(getElapsedMs())}.`);
    setMessage("A clean one-marble finish.");
    return;
  }
  if (!moves.length) {
    stopTimer();
    showOverlay("No legal moves", "Game over", `${marbles} marbles remain after ${state.moveCount} moves.`);
    setMessage("No legal moves remain.");
  } else {
    setMessage(`${moves.length} legal moves available.`);
  }
}

function startTimer() {
  state.startedAt = performance.now();
  stopTimer(false);
  state.timerId = window.setInterval(() => {
    timerEl.textContent = formatTime(getElapsedMs());
  }, 250);
}

function stopTimer(clearStarted = true) {
  if (state.timerId) window.clearInterval(state.timerId);
  state.timerId = null;
  if (clearStarted && state.startedAt) {
    state.elapsedBeforePause = getElapsedMs();
    state.startedAt = null;
  }
  timerEl.textContent = formatTime(getElapsedMs());
}

function getElapsedMs() {
  if (!state.startedAt) return state.elapsedBeforePause;
  return state.elapsedBeforePause + performance.now() - state.startedAt;
}

function formatTime(ms) {
  const total = Math.floor(ms / 1000);
  const minutes = String(Math.floor(total / 60)).padStart(2, "0");
  const seconds = String(total % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function setMessage(text) {
  messageEl.textContent = text;
}

function setSolverStatus(text, progress) {
  solutionStatusEl.textContent = text;
  progressFillEl.style.width = `${Math.max(0, Math.min(100, progress))}%`;
}

function bitmaskFromSet(occupied) {
  let mask = 0n;
  occupied.forEach((id) => {
    mask |= 1n << BigInt(indexById.get(id));
  });
  return mask;
}

function countBits(mask) {
  let count = 0;
  while (mask) {
    mask &= mask - 1n;
    count += 1;
  }
  return count;
}

function legalMovesForMask(mask) {
  return graphMoves.filter((move) => {
    const from = 1n << BigInt(move.fromIndex);
    const over = 1n << BigInt(move.overIndex);
    const to = 1n << BigInt(move.toIndex);
    return (mask & from) && (mask & over) && !(mask & to);
  });
}

function applyMaskMove(mask, move) {
  const from = 1n << BigInt(move.fromIndex);
  const over = 1n << BigInt(move.overIndex);
  const to = 1n << BigInt(move.toIndex);
  return (mask & ~from & ~over) | to;
}

function createSymmetryMaps() {
  const transforms = [
    (x, y) => [x, y],
    (x, y) => [-x, y],
    (x, y) => [x, -y],
    (x, y) => [-x, -y],
    (x, y) => [y, x],
    (x, y) => [-y, x],
    (x, y) => [y, -x],
    (x, y) => [-y, -x]
  ];

  return transforms.map((transform) =>
    POSITIONS.map((node) => {
      const [gx, gy] = transform(node.gx, node.gy);
      return indexById.get(idByGrid.get(`${gx},${gy}`));
    })
  );
}

function transformMask(mask, map) {
  let transformed = 0n;
  for (let index = 0; index < POSITIONS.length; index += 1) {
    if (mask & (1n << BigInt(index))) {
      transformed |= 1n << BigInt(map[index]);
    }
  }
  return transformed;
}

function canonicalMask(mask) {
  let best = mask;
  symmetryMaps.forEach((map) => {
    const transformed = transformMask(mask, map);
    if (transformed < best) best = transformed;
  });
  return best.toString();
}

function solveMask(startMask) {
  const failed = new Set();
  const path = [];

  function orderedMoves(mask) {
    return legalMovesForMask(mask).sort((a, b) => {
      const centerDelta = distanceToCenter(a.to) - distanceToCenter(b.to);
      if (centerDelta !== 0) return centerDelta;
      return legalMovesForMask(applyMaskMove(mask, b)).length - legalMovesForMask(applyMaskMove(mask, a)).length;
    });
  }

  function dfs(mask) {
    const marbleCount = countBits(mask);
    if (marbleCount === 1) return path.slice();
    const key = canonicalMask(mask);
    if (failed.has(key)) return null;
    const legal = orderedMoves(mask);
    if (!legal.length) {
      failed.add(key);
      return null;
    }

    for (const move of legal) {
      path.push(move);
      const solved = dfs(applyMaskMove(mask, move));
      if (solved) return solved;
      path.pop();
    }

    failed.add(key);
    return null;
  }

  return dfs(startMask);
}

async function solveGame() {
  if (state.busy) return;
  const legal = getAllLegalMoves();
  if (!legal.length) {
    checkGameState();
    return;
  }

  state.solutionAbort = false;
  showSolverLoader(true);
  setSolverStatus("Solving", 8);
  await wait(40);

  const mask = bitmaskFromSet(state.occupied);
  const solution = await solveInWorker(mask);
  showSolverLoader(false);

  if (!solution) {
    setSolverStatus("No route", 0);
    setMessage("No complete solution was found from this position.");
    return;
  }

  state.solution = solution;
  setSolverStatus(`${solution.length} moves`, 12);
  setMessage("Animating solution.");

  for (let i = 0; i < solution.length; i += 1) {
    if (state.solutionAbort) break;
    setSolverStatus(`Step ${i + 1}/${solution.length}`, ((i + 1) / solution.length) * 100);
    executeMove(solution[i], { recordUndo: true, checkGame: false, silent: true });
    playTone(420 + (i % 5) * 42, 0.035, 0.035);
    await wait(470);
  }
  setSolverStatus("Complete", 100);
  checkGameState();
}

function solveInWorker(mask) {
  const workerScript = `
    const graphMoves = ${JSON.stringify(graphMoves.map(({ from, over, to, fromIndex, overIndex, toIndex }) => ({ from, over, to, fromIndex, overIndex, toIndex })))};
    const positions = ${JSON.stringify(POSITIONS.map(({ id, x, y }) => ({ id, x, y })))};
    function countBits(mask) {
      let count = 0;
      while (mask) {
        mask &= mask - 1n;
        count += 1;
      }
      return count;
    }
    function legalMovesForMask(mask) {
      return graphMoves.filter((move) => {
        const from = 1n << BigInt(move.fromIndex);
        const over = 1n << BigInt(move.overIndex);
        const to = 1n << BigInt(move.toIndex);
        return (mask & from) && (mask & over) && !(mask & to);
      });
    }
    function applyMaskMove(mask, move) {
      const from = 1n << BigInt(move.fromIndex);
      const over = 1n << BigInt(move.overIndex);
      const to = 1n << BigInt(move.toIndex);
      return (mask & ~from & ~over) | to;
    }
    function distanceToCenter(id) {
      const pos = positions.find((node) => node.id === id);
      return Math.hypot(pos.x - 50, pos.y - 50);
    }
    self.onmessage = ({ data }) => {
      const failed = new Set();
      const path = [];
      const started = Date.now();
      let nodes = 0;
      let lastProgress = 0;

      function orderedMoves(mask) {
        return legalMovesForMask(mask).sort((a, b) => {
          const centerDelta = distanceToCenter(a.to) - distanceToCenter(b.to);
          if (centerDelta !== 0) return centerDelta;
          return legalMovesForMask(applyMaskMove(mask, b)).length - legalMovesForMask(applyMaskMove(mask, a)).length;
        });
      }

      function dfs(mask) {
        nodes += 1;
        if (nodes - lastProgress > 400000) {
          lastProgress = nodes;
          self.postMessage({ type: "progress", nodes, seconds: Math.round((Date.now() - started) / 1000) });
        }
        if (countBits(mask) === 1) return path.slice();
        const key = mask.toString();
        if (failed.has(key)) return null;
        const legal = orderedMoves(mask);
        if (!legal.length) {
          failed.add(key);
          return null;
        }
        for (const move of legal) {
          path.push(move);
          const solved = dfs(applyMaskMove(mask, move));
          if (solved) return solved;
          path.pop();
        }
        failed.add(key);
        return null;
      }

      const solution = dfs(BigInt(data.mask));
      self.postMessage({
        type: "done",
        solution: solution ? solution.map(({ from, over, to }) => ({ from, over, to })) : null,
        nodes,
        ms: Date.now() - started
      });
    };
  `;

  const blob = new Blob([workerScript], { type: "text/javascript" });
  const url = URL.createObjectURL(blob);
  const worker = new Worker(url);

  return new Promise((resolve) => {
    worker.onmessage = ({ data }) => {
      if (data.type === "progress") {
        setSolverStatus(`Searched ${data.nodes.toLocaleString()}`, 20 + ((data.seconds % 20) * 2));
        return;
      }
      worker.terminate();
      URL.revokeObjectURL(url);
      if (!data.solution) {
        resolve(null);
        return;
      }
      const moveByKey = new Map(graphMoves.map((move) => [`${move.from}-${move.over}-${move.to}`, move]));
      resolve(data.solution.map((move) => moveByKey.get(`${move.from}-${move.over}-${move.to}`)).filter(Boolean));
    };
    worker.onerror = () => {
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(null);
    };
    worker.postMessage({ mask: mask.toString() });
  });
}

function distanceToCenter(id) {
  const pos = posById.get(id);
  return Math.hypot(pos.x - 50, pos.y - 50);
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function showSolverLoader(show) {
  solverLoaderEl.classList.toggle("show", show);
  solverLoaderEl.setAttribute("aria-hidden", String(!show));
}

function showOverlay(kicker, title, text) {
  overlayKickerEl.textContent = kicker;
  overlayTitleEl.textContent = title;
  overlayTextEl.textContent = text;
  overlayEl.classList.add("show");
  overlayEl.setAttribute("aria-hidden", "false");
}

function hideOverlay() {
  overlayEl.classList.remove("show");
  overlayEl.setAttribute("aria-hidden", "true");
}

function restart() {
  state.solutionAbort = true;
  newGame();
}

function playTone(frequency, duration, gainValue) {
  if (!state.sound) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = frequency;
    oscillator.type = "sine";
    gain.gain.value = gainValue;
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  } catch {
    state.sound = false;
  }
}

function launchConfetti() {
  const ctx = confettiCanvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  ctx.scale(dpr, dpr);
  const pieces = Array.from({ length: 170 }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * 0.45,
    size: 5 + Math.random() * 8,
    speed: 2 + Math.random() * 4.8,
    spin: Math.random() * Math.PI,
    color: ["#f7c66a", "#55f0b8", "#ff6f91", "#6fc8ff", "#ffffff"][Math.floor(Math.random() * 5)]
  }));
  let frame = 0;

  function draw() {
    frame += 1;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    pieces.forEach((piece) => {
      piece.y += piece.speed;
      piece.x += Math.sin((frame + piece.y) * 0.025) * 1.2;
      piece.spin += 0.12;
      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.spin);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.58);
      ctx.restore();
    });
    if (frame < 220) requestAnimationFrame(draw);
    else clearConfetti();
  }

  draw();
}

function clearConfetti() {
  const ctx = confettiCanvas.getContext("2d");
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

document.getElementById("newGameBtn").addEventListener("click", restart);
document.getElementById("restartBtn").addEventListener("click", restart);
document.getElementById("undoBtn").addEventListener("click", undo);
document.getElementById("hintBtn").addEventListener("click", showHint);
document.getElementById("solveBtn").addEventListener("click", solveGame);
document.getElementById("closeOverlayBtn").addEventListener("click", hideOverlay);
document.getElementById("overlayNewBtn").addEventListener("click", restart);
document.getElementById("darkModeBtn").addEventListener("click", () => document.body.classList.toggle("dark"));
document.getElementById("soundBtn").addEventListener("click", (event) => {
  state.sound = !state.sound;
  event.currentTarget.textContent = state.sound ? "Sound On" : "Sound Off";
  event.currentTarget.setAttribute("aria-pressed", String(state.sound));
});

createBoard();
newGame();
