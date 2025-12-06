const pieces = document.querySelectorAll(".puzzle-piece");

pieces.forEach(piece => {
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  piece.addEventListener("pointerdown", (e) => {
    isDragging = true;
    const rect = piece.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    piece.setPointerCapture(e.pointerId);
    piece.style.zIndex = 1000; // bring to front while dragging
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const x = e.clientX - offsetX;
    const y = e.clientY - offsetY;

    // Keep inside viewport
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = piece.offsetWidth;
    const h = piece.offsetHeight;

    piece.style.left = Math.min(Math.max(0, x), vw - w) + "px";
    piece.style.top = Math.min(Math.max(0, y), vh - h) + "px";

    // live snapping while dragging
    if (typeof checkInterlock === "function") {
      checkInterlock();
    }
  });

  window.addEventListener("pointerup", () => {
    if (isDragging) {
      isDragging = false;
      piece.style.zIndex = "";
      if (typeof checkInterlock === "function") {
        checkInterlock();
      }
    }
  });
});
