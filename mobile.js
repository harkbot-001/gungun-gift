let highestZ = 1;

class Paper {
  holdingPaper = false;
  touchX = 0;
  touchY = 0;
  startTouchX = 0;
  startTouchY = 0;
  startPaperX = 0;
  startPaperY = 0;
  rotation = Math.random() * 30 - 15;
  currentPaperX = 0;
  currentPaperY = 0;
  rafId = null;

  init(paper) {
    paper.addEventListener("touchmove", (e) => {
      e.preventDefault();
      this.touchX = e.touches[0].clientX;
      this.touchY = e.touches[0].clientY;

      if (this.holdingPaper) {
        this.scheduleUpdate(paper);
      }
    }, { passive: false });

    paper.addEventListener("touchstart", (e) => {
      if (this.holdingPaper) return;
      this.holdingPaper = true;

      paper.style.zIndex = highestZ;
      highestZ += 1;

      this.startTouchX = e.touches[0].clientX;
      this.startTouchY = e.touches[0].clientY;
      this.startPaperX = this.currentPaperX;
      this.startPaperY = this.currentPaperY;
    }, { passive: false });

    paper.addEventListener("touchend", () => {
      this.holdingPaper = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    });
  }

  scheduleUpdate(paper) {
    if (this.rafId) return;
    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;
      this.applyTransform(paper);
    });
  }

  applyTransform(paper) {
    if (!this.holdingPaper) return;

    const dx = this.touchX - this.startTouchX;
    const dy = this.touchY - this.startTouchY;
    this.currentPaperX = this.startPaperX + dx;
    this.currentPaperY = this.startPaperY + dy;

    paper.style.transform = `translateX(${this.currentPaperX}px) translateY(${this.currentPaperY}px) rotateZ(${this.rotation}deg)`;
  }
}

const papers = Array.from(document.querySelectorAll(".paper"));

papers.forEach(paper => {
  const p = new Paper();
  p.init(paper);
});
