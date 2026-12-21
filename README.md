# Reveladori

Reveladori is a browser-based editor for scanned film. It converts color and
black-and-white negatives into positives.

## Run locally

Currently there’s no build step or package installation. To run it simply clone
this repository and start a static HTTP server.

For example, if you have Python 3 installed you can run this command:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open [Reveladori](http://127.0.0.1:8000/) in a browser. The app starts
with a sample negative. Press **B** to see the developed image and press it
again to compare with the original.

Use HTTP even when running locally. Opening `index.html` directly via `file://`
can prevent the browser from loading the RAW decoder.

## Scanner profiles

The built-in profiles live in [`profiles/`](profiles/README.md). Under
**Develop**, use **Save profile** to download the selected one as JSON and
**Load profile** to add your own.

## Languages

The interface is available in English and Spanish. To add another language, see
[Adding a language](locales/README.md).
