"use strict";

// Cada página mantém as imagens, as legendas e os links no próprio HTML.
const frames = [...document.querySelectorAll("figure")];
const viewer = document.querySelector("dialog");
let current = 0;

function showFrame(index) {
  current = (index + frames.length) % frames.length;
  const frame = frames[current];
  if (!viewer) {
    frames.forEach((item) => { item.hidden = item !== frame; });
    return;
  }

  const source = frame.querySelector("img");
  const enlarged = viewer.querySelector("img");
  enlarged.src = source.src;
  enlarged.alt = source.alt;
  viewer.querySelector("h2").textContent = frame.querySelector("span").textContent.trim();
  viewer.querySelector("p").textContent = frame.querySelector("figcaption").textContent;
  if (!viewer.open) viewer.showModal();
  history.replaceState(null, "", "#" + frame.id);
}

document.querySelectorAll("[data-step]").forEach((button) => {
  button.addEventListener("click", () => showFrame(current + Number(button.dataset.step)));
});

if (viewer) {
  frames.forEach((frame, index) => {
    frame.querySelector("a").addEventListener("click", (event) => {
      event.preventDefault();
      showFrame(index);
    });
  });
  viewer.querySelector(".close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", () => {
    const url = new URL(location.href);
    url.hash = "";
    history.replaceState(null, "", url.href);
    frames[current].querySelector("a").focus();
  });
  document.addEventListener("keydown", (event) => {
    if (!viewer.open) return;
    if (event.key === "ArrowLeft") showFrame(current - 1);
    if (event.key === "ArrowRight") showFrame(current + 1);
  });
  const linked = frames.findIndex((frame) => "#" + frame.id === location.hash);
  if (linked >= 0) {
    // Aguarde a navegação até a âncora antes de transferir o foco ao diálogo.
    window.addEventListener("load", () => showFrame(linked), { once: true });
  }
}
