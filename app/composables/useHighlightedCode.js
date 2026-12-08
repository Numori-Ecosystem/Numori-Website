/**
 * Syntax-highlight a code string with Shiki, for the UI manual's code blocks.
 *
 * This runs once on the server during prerender; the result is serialised into
 * the page payload, so the highlighter never loads on the client and the
 * hydrated markup matches the server's. A dual light/dark theme with
 * `defaultColor: false` emits both palettes as CSS variables, and
 * `assets/css/main.css` (`.code-source`) switches to the dark one under `.dark`.
 *
 * Resolves to the `useAsyncData` result; `data` is the highlighted HTML, or null
 * when highlighting is unavailable, so callers keep a plain `<pre>` fallback.
 *
 * @param {string} code Source to highlight.
 * @param {string} lang Any Shiki language id, e.g. 'vue-html', 'ts', 'css', 'bash'.
 *
 * @example
 * const { data: highlighted } = await useHighlightedCode(props.code, 'ts')
 */
export const useHighlightedCode = (code, lang) =>
  useAsyncData(`code-${lang}-${hashCode(code)}`, async () => {
    // Guarded so Vite dead-code-eliminates the Shiki import from the client
    // build: the branch is unreachable there, so the highlighter (and its wasm
    // engine) never ships to the browser. On the client the extracted payload
    // supplies the already-highlighted markup, so this handler never runs anyway.
    if (import.meta.server) {
      const { codeToHtml } = await import('shiki')
      return codeToHtml(code, {
        lang,
        themes: { light: 'github-light', dark: 'github-dark-default' },
        defaultColor: false,
      })
    }
    return null
  })

/** Small stable hash so the async-data key stays short and per-snippet. */
function hashCode(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (Math.imul(31, hash) + str.charCodeAt(i)) | 0
  }
  return (hash >>> 0).toString(36)
}
