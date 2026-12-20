# Adding a language

1. Copy `en.js` to a new file using a BCP 47 language tag, such as `fr.js`.
2. Change the first two arguments of `i18n.register` to the tag and the native language name, such as `'fr', 'Français'`.
3. Translate the values, keeping the keys and named placeholders like `{name}`. For counts, use the categories returned by `Intl.PluralRules` for the language and include an `other` form. Keep filename extensions intact.
4. Load the file alongside the other catalogs in `index.html`. The toolbar lists registered languages in script order. Missing keys fall back to English.

For new controls, put `data-i18n="key"` on the text element. Use a child span when the control also contains an icon or input. Attributes use `data-i18n-title`, `data-i18n-aria-label`, `data-i18n-alt` or `data-i18n-content`.

Use `tr('key', {name})` for dynamic text. Refresh any visible dynamic text when the language changes in the `i18n.init` callback. Keep stored settings and control values independent of display text.
