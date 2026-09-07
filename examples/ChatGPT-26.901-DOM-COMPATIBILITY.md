# ChatGPT 26.901 DOM compatibility reference

ChatGPT Desktop `26.901.51231` no longer exposes the legacy
`main.main-surface` or `.composer-surface-chrome` markers. It exposes stable
data attributes instead:

- `main[data-app-shell-main-surface]`
- `[data-composer-surface-variant]`

`CodexDOMCompatibility.mjs` keeps the legacy selectors as fallbacks and adds
the new attributes. Production integration should use the same combined
selectors in the renderer probe, early-injection gate, verification routine,
and renderer-side shell lookup.

Stylesheet rules should replace:

```css
main.main-surface
```

with:

```css
main:is(.main-surface, [data-app-shell-main-surface])
```

and replace:

```css
.composer-surface-chrome
```

with:

```css
:is(.composer-surface-chrome, [data-composer-surface-variant])
```

Run the reference tests with:

```sh
node --test examples/CodexDOMCompatibility.test.mjs
```

The selectors were verified against ChatGPT Desktop `26.901.51231`. Live CDP
testing confirmed successful renderer detection, theme injection, transparent
main/sidebar surfaces, composer styling, and no horizontal document overflow.
