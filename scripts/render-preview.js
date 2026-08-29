// `marked` is loaded globally via the CDN <script> tag in index.html
// (a UMD build, so it isn't something we can `import` as a module).

/**
 * Renders line breaks as <br> for single newlines, matching how most
 * people expect a live preview to behave when they just press Enter.
 */
marked.use({ breaks: true });

/**
 * Converts a markdown string into rendered HTML.
 * @param {string} markdown
 * @returns {string}
 */
export function renderPreview(markdown) {
  return marked.parse(markdown);
}
