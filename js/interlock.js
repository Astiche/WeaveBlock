const SNAP_DISTANCE = 30; // smaller because pieces are 100px

// Supports MULTIPLE relationships per piece!
const snapOffsets = {
  piece2: [
    { relativeTo: "piece1", offsetX: 84, offsetY: 0 },
    { relativeTo: "piece3", offsetX: -84, offsetY: -84 }
  ],

  piece3: [
    { relativeTo: "piece1", offsetX: 0,  offsetY: 84 },
    { relativeTo: "piece2", offsetX: 84, offsetY: 84 }
  ],

  piece4: [
    { relativeTo: "piece1", offsetX: 84, offsetY: 84 },
    { relativeTo: "piece2", offsetX: 0,  offsetY: 84 }
  ],
};


function checkInterlock() {
  const pieces = document.querySelectorAll(".puzzle-piece");

  pieces.forEach(piece => {
    let snapRules = snapOffsets[piece.id];
    if (!snapRules) return;

    // Convert single rule → array of rules
    if (!Array.isArray(snapRules)) snapRules = [snapRules];

    const pieceLeft = parseInt(piece.style.left) || 0;
    const pieceTop  = parseInt(piece.style.top) || 0;

    snapRules.forEach(rule => {
      const anchor = document.getElementById(rule.relativeTo);
      if (!anchor) return;

      const anchorLeft = parseInt(anchor.style.left) || 0;
      const anchorTop  = parseInt(anchor.style.top) || 0;

      const dx = (anchorLeft + rule.offsetX) - pieceLeft;
      const dy = (anchorTop + rule.offsetY) - pieceTop;
      const distance = Math.sqrt(dx*dx + dy*dy);

      if (distance < SNAP_DISTANCE) {
        piece.style.left = (anchorLeft + rule.offsetX) + "px";
        piece.style.top  = (anchorTop + rule.offsetY) + "px";

        piece.style.transition = "0.1s";
        setTimeout(() => (piece.style.transition = ""), 150);
      }
    });
  });
}
