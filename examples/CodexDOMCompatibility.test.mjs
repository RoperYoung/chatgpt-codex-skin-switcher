import assert from "node:assert/strict";
import test from "node:test";

import {
  CODEX_CSS_SELECTORS,
  CODEX_DOM_SELECTORS,
  probeCodexRenderer,
} from "./CodexDOMCompatibility.mjs";

function fakeDocument(matches) {
  return {
    querySelector(selector) {
      return matches.has(selector) ? { selector } : null;
    },
  };
}

test("recognizes the current data-attribute shell", () => {
  const document = fakeDocument(new Set([
    CODEX_DOM_SELECTORS.shell,
    CODEX_DOM_SELECTORS.sidebar,
    CODEX_DOM_SELECTORS.composer,
  ]));

  assert.deepEqual(probeCodexRenderer(document), {
    markers: { shell: true, sidebar: true, composer: true, main: false },
    codex: true,
  });
});

test("keeps the legacy selectors as fallbacks", () => {
  assert.match(CODEX_DOM_SELECTORS.shell, /main\.main-surface/);
  assert.match(CODEX_DOM_SELECTORS.composer, /\.composer-surface-chrome/);
  assert.match(CODEX_CSS_SELECTORS.shell, /data-app-shell-main-surface/);
  assert.match(CODEX_CSS_SELECTORS.composer, /data-composer-surface-variant/);
});

test("rejects non-shell overlay pages", () => {
  const document = fakeDocument(new Set([CODEX_DOM_SELECTORS.shell]));
  assert.equal(probeCodexRenderer(document).codex, false);
});

