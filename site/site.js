// SPDX-FileCopyrightText: Copyright (c) Kitware Inc.
// SPDX-License-Identifier: BSD-3-Clause

// What Tack generates for each device, and what compiles it.
const devices = {
  cpu: ["LLVM IR", "LLVM’s JIT"],
  metal: ["Metal Shading Language", "the Metal API"],
  cuda: ["CUDA C", "NVRTC"],
  hip: ["HIP C", "hipRTC"],
  level_zero: ["OpenCL C", "ocloc, to SPIR-V,"]
};

function toggle(group, selector, choose) {
  group.hidden = false;
  group.addEventListener("click", event => {
    const button = event.target.closest(selector);
    if (!button) return;
    choose(button);
    for (const choice of group.querySelectorAll("button")) {
      choice.setAttribute("aria-pressed", String(choice === button));
    }
  });
}

toggle(document.querySelector(".device-controls"), "button[data-device]", button => {
  const key = button.dataset.device;
  document.querySelector("#device-name").textContent = key;
  document.querySelector("#device-language").textContent = devices[key][0];
  document.querySelector("#device-compiler").textContent = devices[key][1];
});

const levels = {
  low: { value: "-0.7", triangles: "17,585", alt: "Triangulated gyroid at level minus 0.7, with thin connections and wide openings." },
  zero: { value: "0.0", triangles: "20,280", alt: "Orange triangulated gyroid surface with interconnected passages through the volume." },
  high: { value: "0.7", triangles: "17,585", alt: "Triangulated gyroid at level plus 0.7, with openings through the opposite side of the field." }
};
toggle(document.querySelector(".level-controls"), "button[data-level]", button => {
  const level = levels[button.dataset.level];
  const image = document.querySelector("#surface-image");
  image.src = "assets/gyroid-" + button.dataset.level + ".webp";
  image.alt = level.alt;
  document.querySelector("#surface-count").textContent =
    level.triangles + " triangles · level " + Number(level.value);
});

const copy = document.querySelector("#copy");
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    const status = document.querySelector("#copy-status");
    try {
      await navigator.clipboard.writeText(document.querySelector(".terminal code").textContent);
      copy.textContent = "Copied";
      status.textContent = "Installation commands copied.";
    } catch {
      status.textContent = "Select and copy the commands above.";
    }
  });
}
