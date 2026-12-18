# Somewhere, a Lighthouse — open demo

A small, bilingual web demo inspired by [Somewhere, a Lighthouse](https://somewhere-lighthouse.web.app/), a personal creative project about encountering a lighthouse and taking a quiet moment.

This repository is a simplified, independently runnable example. It is **not** the source code of the live website.

## Try it

Open `index.html` in a browser. If your browser blocks local scripts, start a local web server from this folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What it demonstrates

- A short, optional reflection followed by a randomly chosen lighthouse.
- English and Simplified Chinese interface text.
- A locally generated postcard PNG.
- A plain HTML, CSS, and JavaScript implementation with no build step or external dependencies.

The lighthouse names, locations, and artwork in this demo are fictional. The page has no analytics or network calls. Text entered into the box is used only in the current browser session and is not sent to a server.

## Project scope

The live project is a personal, non-clinical creative experience. The public demo is a new, small open-source release intended to make one interaction easy to inspect, run, and adapt. It does not include the live site's full source, real lighthouse research data, original production illustrations, or other private materials. Those are outside the scope of this repository.

The live experience is for reflection and creative expression. It is not mental-health care or a substitute for professional support.

## Contributing

Small, thoughtful improvements are welcome. Please open an issue before a larger change so the scope can be discussed. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The code in this repository is released under the MIT License. See [LICENSE](LICENSE). The project name and the separately hosted live site's materials are not licensed by this repository.
