/**
 * Wires a textarea editor to a live-rendered markdown preview element.
 * Relies on the global `marked` object loaded via CDN script tag in index.html.
 * @param {{ editorId: string, previewId: string }} config
 */
export function initMarkdownPreview({ editorId, previewId }) {
  const editor = document.getElementById(editorId);
  const preview = document.getElementById(previewId);

  marked.use({ breaks: true });

  const renderPreview = () => {
    preview.innerHTML = marked.parse(editor.value);
  };

  renderPreview();
  editor.addEventListener("input", renderPreview);
}
