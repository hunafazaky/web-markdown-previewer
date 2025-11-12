// Get Elements
const editor = document.getElementById("editor");
const preview = document.getElementById("preview");
// Configure
marked.use({
  breaks: true
});
// Variable and Function
const previewUpdate = (event) => {
  const text = event ? event.target.value : editor.value;
  preview.innerHTML = marked.parse(`${text}`);
};
// Events
previewUpdate();
editor.addEventListener("input", previewUpdate);