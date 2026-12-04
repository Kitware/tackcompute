const knots = {
  trefoil: ["Trefoil knot", "A trefoil knot formed by rows of illuminated orange points."],
  cinquefoil: ["Cinquefoil knot", "An orange point cloud wound into a five-lobed torus knot."],
  "three-four": ["(3, 4) torus knot", "Three interwoven loops of orange points wind four times around a torus."]
};
const controls = document.querySelector(".knot-controls");
controls.hidden = false;
controls.addEventListener("click", event => {
  const button = event.target.closest("button[data-knot]");
  if (!button) return;
  const key = button.dataset.knot;
  const image = document.querySelector("#knot");
  image.src = "assets/" + key + ".webp";
  image.alt = knots[key][1];
  document.querySelector("#knot-name").textContent = knots[key][0];
  for (const choice of controls.querySelectorAll("button")) {
    choice.setAttribute("aria-pressed", String(choice === button));
  }
});

const levels = {
  low: { value: "-0.7", triangles: "17,585", alt: "Triangulated gyroid at level minus 0.7, with thin connections and wide openings." },
  zero: { value: "0.0", triangles: "20,280", alt: "Orange triangulated gyroid surface with interconnected passages through the volume." },
  high: { value: "0.7", triangles: "17,585", alt: "Triangulated gyroid at level plus 0.7, with openings through the opposite side of the field." }
};
const levelControls = document.querySelector(".level-controls");
levelControls.hidden = false;
levelControls.addEventListener("click", event => {
  const button = event.target.closest("button[data-level]");
  if (!button) return;
  const key = button.dataset.level;
  const level = levels[key];
  const image = document.querySelector("#surface-image");
  image.src = "assets/gyroid-" + key + ".webp";
  image.alt = level.alt;
  document.querySelector("#surface-count").textContent =
    level.triangles + " triangles · level " + Number(level.value);
  document.querySelector("#code-level").textContent = level.value;
  for (const choice of levelControls.querySelectorAll("button")) {
    choice.setAttribute("aria-pressed", String(choice === button));
  }
});

const copy = document.querySelector("#copy");
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    const status = document.querySelector("#copy-status");
    try {
      await navigator.clipboard.writeText(document.querySelector(".terminal code").textContent);
      copy.textContent = "Copied";
      status.textContent = "Installation command copied.";
    } catch {
      status.textContent = "Select and copy the command above.";
    }
  });
}
