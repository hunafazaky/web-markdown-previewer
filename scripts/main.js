import { renderPreview } from "./render-preview.js";

const editor = document.querySelector("#editor");
const preview = document.querySelector("#preview");

function updatePreview() {
  preview.innerHTML = renderPreview(editor.value);
}

updatePreview();
editor.addEventListener("input", updatePreview);
