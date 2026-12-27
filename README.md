# Roberto Morales Ponce

[Academic website](https://robertomoralesp.github.io/Webpage/) · University of Deusto, Bilbao

Research on control of partial differential equations, inverse problems and machine learning. The website includes publications, research software, teaching, talks and outreach.

## Site structure

- `index.html` contains the text, links and publication list.
- `style.css` defines the typography, colours and responsive layout.
- `site.js` adds search, publication filters and mobile navigation.
- `assets/` contains the public CV, portrait, illustrations and local fonts.

The website runs without a build step. Open `index.html` to preview it locally.

## Publication list

Add an `article` with class `paper` inside `#papers`, following an existing example. Set `data-type` to `published` or `preprint` and use space-separated topics from `control`, `inverse` and `learning` in `data-topics`. The search and filters use the HTML list directly.

## Fonts

EB Garamond and Inter are bundled as subsets under the SIL Open Font License. See the [EB Garamond](assets/fonts/ebgaramond-license.txt) and [Inter](assets/fonts/inter-license.txt) licences.
