"use strict";

// Timeline filters: cards are in the HTML, so the archive is fully readable
// even if this script fails. Filtering only toggles visibility.
const chips = document.querySelectorAll(".chip[data-filter]");
const cards = document.querySelectorAll("#cards .card");
const count = document.getElementById("count");

function applyFilter(kind) {
  let shown = 0;
  cards.forEach((card) => {
    const visible = kind === "all" || card.dataset.kind === kind;
    card.hidden = !visible;
    if (visible) shown += 1;
  });
  chips.forEach((chip) => {
    const active = chip.dataset.filter === kind;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  if (count) {
    count.textContent =
      kind === "all"
        ? `Showing all ${shown} milestones.`
        : `Showing ${shown} ${kind} milestones.`;
  }
}

chips.forEach((chip) =>
  chip.addEventListener("click", () => applyFilter(chip.dataset.filter)),
);
applyFilter("all");

// Stat counters count up once when scrolled into view. Final values are
// already in the HTML, so no-JS and reduced-motion users see real numbers.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function countUp(el) {
  const target = Number(el.dataset.count);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  const format = (n) => prefix + n.toLocaleString("en-IN") + suffix;
  if (reduceMotion || !Number.isFinite(target)) {
    el.textContent = format(target);
    return;
  }
  const start = performance.now();
  const duration = 900;
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = format(Math.round(target * progress));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const nums = document.querySelectorAll(".num[data-count]");
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          seen.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );
  nums.forEach((num) => seen.observe(num));
} else {
  nums.forEach(countUp);
}
