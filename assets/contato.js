"use strict";

const form = document.querySelector("form");
const message = document.querySelector("#mensagem");
const preview = document.querySelector(".preview");

form.addEventListener("input", () => {
  preview.hidden = true;
  message.setCustomValidity(message.value.trim() ? "" : "Escreva uma mensagem.");
});

form.addEventListener("reset", () => {
  message.setCustomValidity("");
  preview.hidden = true;
  preview.querySelector("strong").textContent = "";
  preview.querySelector("p").textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#nome").value.trim();
  const email = document.querySelector("#email").value.trim();
  preview.querySelector("strong").textContent = name + " · " + email;
  preview.querySelector("p").textContent = message.value.trim();
  preview.hidden = false;
  preview.focus();
});
