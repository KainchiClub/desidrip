document.addEventListener("DOMContentLoaded", () => {
  // Video fallback to canvas if a video file is missing or cannot play
  const mediaPairs = [
    { videoId: "heroPourVideo", canvasId: "pourCanvas", mode: "pour" },
    { videoId: "miniGlassVideo", canvasId: "miniGlassCanvas", mode: "swirl" },
    { videoId: "balancePourVideo", canvasId: "balancePourCanvas", mode: "cream" }
  ];

  mediaPairs.forEach(({ videoId, canvasId, mode }) => {
    const video = document.getElementById(videoId);
    const canvas = document.getElementById(canvasId);
    if (!video || !canvas) return;

    const activateFallback = () => {
      video.classList.add("hidden");
      canvas.classList.remove("hidden");
      drawCoffeeAnimation(canvas, mode);
    };

    video.addEventListener("error", activateFallback, { once: true });
    video.play().catch(() => {});
  });

  // Showcase canvases
  document.querySelectorAll(".swirl-canvas").forEach((canvas) => {
    const mode = canvas.dataset.mode || "swirl";
    drawCoffeeAnimation(canvas, mode);
  });

  // Carousel controls
  const track = document.getElementById("stageTrack");
  const slides = track ? Array.from(track.children) : [];
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const dotsContainer = document.getElementById("stageDots");

  let currentIndex = 0;

  if (slides.length > 0 && dotsContainer) {
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `stage-dot${idx === 0 ? " active" : ""}`;
      dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      dot.addEventListener("click", () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(index) {
    if (!track || slides.length === 0) return;
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });
    }
  }

  prevBtn?.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => goToSlide(currentIndex + 1));

  // Simple login prompt interaction
  const loginBtn = document.getElementById("loginBtn");
  loginBtn?.addEventListener("click", () => {
    alert("Desi Drip member portal is coming soon.");
  });
});

function drawCoffeeAnimation(canvas, mode) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let tick = 0;

  function render() {
    tick += 0.025;
    const { width, height } = canvas;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#2a1b12");
    grad.addColorStop(1, "#140c08");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.52;
    const maxR = Math.min(width, height) * 0.36;

    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      const radius = maxR * (0.35 + i * 0.11);
      const offset = Math.sin(tick + i * 0.8) * 10;
      ctx.arc(cx + offset * 0.4, cy + offset * 0.3, radius, 0, Math.PI * 2);
      ctx.strokeStyle =
        mode === "cream"
          ? `rgba(244, 226, 200, ${0.42 - i * 0.05})`
          : `rgba(196, 134, 84, ${0.45 - i * 0.06})`;
      ctx.lineWidth = mode === "pour" ? 3 : 2;
      ctx.stroke();
    }

    requestAnimationFrame(render);
  }

  render();
}
