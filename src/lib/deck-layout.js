function shuffleInPlace(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getGridNeighbors(index, cols, total) {
  const row = Math.floor(index / cols);
  const col = index % cols;
  const rows = Math.ceil(total / cols);
  const neighbors = [];

  if (col > 0) neighbors.push(index - 1);
  if (col < cols - 1) neighbors.push(index + 1);
  if (row > 0) neighbors.push(index - cols);
  if (row < rows - 1 && index + cols < total) neighbors.push(index + cols);

  return neighbors;
}

export function hasAdjacentMatchingTiles(deck, cols) {
  for (let i = 0; i < deck.length; i++) {
    for (const j of getGridNeighbors(i, cols, deck.length)) {
      if (deck[i].iconId === deck[j].iconId) return true;
    }
  }
  return false;
}

function placeWithoutAdjacentPairs(cards, cols) {
  const deck = new Array(cards.length);
  const remaining = [...cards];

  function canPlace(pos, card) {
    return getGridNeighbors(pos, cols, deck.length).every(
      (n) => !deck[n] || deck[n].iconId !== card.iconId
    );
  }

  function solve(pos) {
    if (pos === deck.length) return true;

    const options = shuffleInPlace([...remaining]);
    for (const card of options) {
      if (!canPlace(pos, card)) continue;
      deck[pos] = card;
      remaining.splice(remaining.indexOf(card), 1);
      if (solve(pos + 1)) return true;
      remaining.push(card);
      deck[pos] = undefined;
    }
    return false;
  }

  return solve(0) ? deck : null;
}

/** Shuffle deck so matching icons are never on orthogonally adjacent tiles. */
export function layoutDeck(cards, cols) {
  const pool = [...cards];

  for (let attempt = 0; attempt < 2000; attempt++) {
    const deck = shuffleInPlace([...pool]);
    if (!hasAdjacentMatchingTiles(deck, cols)) return deck;
  }

  const placed = placeWithoutAdjacentPairs(pool, cols);
  if (placed) return placed;

  return shuffleInPlace([...pool]);
}
