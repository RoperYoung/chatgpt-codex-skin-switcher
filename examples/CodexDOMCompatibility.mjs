/**
 * Stable and legacy selectors used to recognize ChatGPT/Codex Desktop.
 *
 * ChatGPT Desktop 26.901.51231 replaced `.main-surface` and
 * `.composer-surface-chrome` with stable data attributes. Keeping both forms
 * avoids regressing older desktop builds while restoring injection on the new
 * shell.
 */
export const CODEX_DOM_SELECTORS = Object.freeze({
  shell: "main.main-surface, main[data-app-shell-main-surface]",
  sidebar: "aside.app-shell-left-panel",
  composer: ".composer-surface-chrome, [data-composer-surface-variant]",
});

/** Equivalent selectors for stylesheet rules that need both generations. */
export const CODEX_CSS_SELECTORS = Object.freeze({
  shell: "main:is(.main-surface, [data-app-shell-main-surface])",
  composer: ":is(.composer-surface-chrome, [data-composer-surface-variant])",
});

/**
 * Probe a CDP page without relying on generated CSS-module class names.
 * Overlay pages are deliberately rejected because they do not contain the
 * app-shell sidebar.
 */
export function probeCodexRenderer(document) {
  const shell = document.querySelector(CODEX_DOM_SELECTORS.shell);
  const sidebar = document.querySelector(CODEX_DOM_SELECTORS.sidebar);
  const composer = document.querySelector(CODEX_DOM_SELECTORS.composer);
  const main = document.querySelector('[role="main"]');

  return {
    markers: {
      shell: Boolean(shell),
      sidebar: Boolean(sidebar),
      composer: Boolean(composer),
      main: Boolean(main),
    },
    codex: Boolean(shell && sidebar),
  };
}

