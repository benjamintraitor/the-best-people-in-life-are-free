# The Best People in Life Are Free

An interactive bilingual corpus built from 494 Taylor Swift lyric lines. The site includes:

- searchable and filterable corpus records
- four linked visualisations
- a bilingual coding codebook
- a letter-style learning report
- an AI-use declaration

## Structure

- `index.html` — homepage
- `explorer.html` — corpus search and filtering
- `visuals.html` — interactive visualisations
- `codebook.html` — annotation rules and examples
- `report.html` — learning report
- `ai-use.html` — AI-use declaration
- `data/corpus.json` — the 494-entry dataset
- `covers/` — album artwork
- `report-assets/` — report chart previews

## Local preview

```bash
cd site
python3 -m http.server 8000
```

Open <http://localhost:8000/>.

## Deployment

The site is a static HTML/CSS/JavaScript application and can be deployed directly through GitHub Pages.
