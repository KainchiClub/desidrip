document.addEventListener("DOMContentLoaded", () => {
  const heroVideo = document.getElementById("heroPourVideo");
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.playsInline = true;
    const tryPlay = () => heroVideo.play().catch(() => {});
    tryPlay();
    heroVideo.addEventListener("canplay", tryPlay, { once: true });
  }

  const sections = ["hero-top", "find-balance", "your-moment"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const railDots = Array.from(document.querySelectorAll(".rail-dot"));

  const updateActiveDot = () => {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let activeId = "hero-top";

    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    });

    railDots.forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.section === activeId);
    });
  };

  window.addEventListener("scroll", updateActiveDot, { passive: true });
  updateActiveDot();

  const orderModal = document.getElementById("orderModal");
  const orderBoxBtn = document.getElementById("orderBoxBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const confirmBoxBtn = document.getElementById("confirmBoxBtn");
  const loginBtn = document.getElementById("loginBtn");

  const openModal = (title, desc) => {
    if (!orderModal) return;
    const titleEl = document.getElementById("modalTitle");
    const descEl = document.getElementById("modalDesc");
    if (titleEl && title) titleEl.textContent = title;
    if (descEl && desc) descEl.textContent = desc;
    orderModal.classList.remove("hidden");
  };

  const closeModal = () => {
    orderModal?.classList.add("hidden");
  };

  orderBoxBtn?.addEventListener("click", () => {
    openModal(
      "Desi Drip Pantry Box",
      "6 small-batch cold brew bottles with free shipping and 15% Weekly Ritual savings."
    );
  });

  loginBtn?.addEventListener("click", () => {
    openModal(
      "Member Ritual Access",
      "Manage your recurring Desi Drip cold brew drops and upcoming deliveries."
    );
  });

  closeModalBtn?.addEventListener("click", closeModal);
  confirmBoxBtn?.addEventListener("click", closeModal);

  orderModal?.addEventListener("click", (e) => {
    if (e.target === orderModal) closeModal();
  });
});
