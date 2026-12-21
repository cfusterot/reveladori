# Scanner profiles

Each file here holds one profile in the `reveladori-perfil` format, wrapped in
`profiles.register(…)`. The JSON inside is the same as in the files that
**Save profile** and **Load profile** use. `profiles.js` checks and stores them.

## Load a profile

Click **Load profile** or drop the `.json` file onto the window. The browser
keeps it. A file with the same `id` replaces the earlier version, even a
built-in one. **Remove profile** brings the built-in version back.

## Add a built-in profile

1. Save the JSON here as `<id>.js`, wrapped in `profiles.register(…);`.
2. Add its `<script>` to `index.html`, after `profiles.js`. The list follows
   script order.
3. Texts are in Spanish. For other languages, add `profile.<id>.color`,
   `profile.<id>.bw` or `profile.<id>.slide` to the file in `locales/`.

Don't change the `id` of a profile in use, because saved photos refer to it. If
you have to, list the old one in `alias`.

## General fields

| Field | Meaning |
| --- | --- |
| `formato`, `version_formato` | Always `"reveladori-perfil"` and `1` |
| `id`, `version` | Identifier and version of the profile |
| `escaner`, `objetivo` | Scanner and target look. Together they form the name in the list |
| `descripcion` | Notes about the profile. The editor doesn't show them |
| `gamma_escaneo` | Scan gamma the profile was calibrated with (`1` for linear RAW) |
| `auto` | Optional. Use this profile by default for `"tiff"` (any file that isn't RAW) or `"raw"` |
| `alias` | Optional. Earlier ids of this profile |
| `pelicula` | Optional. Film type to select with the profile: `"color"`, `"bw"` or `"slide"` |

`color`, `bw` and `slide` hold the settings for each film type. Their `texto` is
the hint shown in the editor.

## `color`

| Field | Meaning |
| --- | --- |
| `R` | Density range of each channel |
| `kx` | First and last input position of the curves |
| `C` | Output curve of each channel, as evenly spaced points |
| `mat` | 3×3 color matrix applied after the curves |
| `ae` | Highlight protection: strength, threshold and base exposure offset |
| `aeMax` | Limit of the highlight protection |
| `ae_medios` | Exposure from midtone density: strength, reference and limit |
| `levantar_medios` | Lift the midtones of dark frames |

`xo`, an offset of each channel before its curve, is also accepted, as are
`sat`, `sh` and `hi`.

## `bw`

`cLo` and `cHi` set the contrast in shadows and highlights. `oLo` and `oHi` set
the output black and white.

## `slide`

| Field | Meaning |
| --- | --- |
| `balance` | Share of the color cast to remove, from 0 to 1 (0.5 by default) |
| `negro` | Share of the veil to remove from the blacks, from 0 to 1 |
| `curva` | Tone curve of each channel, from 0 to 1 |
| `mat`, `sat` | Color matrix and saturation |
| `sh`, `hi` | RGB shift in shadows and highlights |
