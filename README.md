# Airline Miles Calculator

**[Try the live calculator →](https://loyaltytip.github.io/airline-miles-calculator/)**

A free, standalone airline miles value calculator. Pure static site: no build step, no dependencies.

## Version and citation

Current release: **v1.1.0** (18 December 2026). See [CHANGELOG.md](CHANGELOG.md) for dated changes.

To reference this tool, cite: LoyaltyTip, *Airline Miles Calculator*, v1.1 (December 2026), [loyaltytip.github.io/airline-miles-calculator/](https://loyaltytip.github.io/airline-miles-calculator/). Typical values follow The Points Guy's December 2026 valuation table; the methodology and programme-by-programme reasoning are on the [LoyaltyTip value chart](https://www.loyaltytip.com/airline/how-much-are-airline-miles-worth/).

This tool is part of [LoyaltyTip](https://www.loyaltytip.com/), a frequent traveler resource covering airline and hotel loyalty programs, points values, award charts, promotions and status guides. For the full value chart, program-by-program guidance and buying advice, see the [airline miles value chart and buying guide on LoyaltyTip](https://www.loyaltytip.com/airline/how-much-are-airline-miles-worth/).

## Files

- `index.html` — the full tool page (value chart, calculator, formula, FAQ)
- `style.css` — responsive styling
- `app.js` — calculator logic; reads the value chart table as its single data source

## Data source

Values in the chart are US cents as of December 2026, following The Points Guy's December valuation table. The full write-up, including the programme-by-programme reasoning and the formula behind the calculator, is the [airline miles value chart on LoyaltyTip](https://www.loyaltytip.com/airline/how-much-are-airline-miles-worth/). To update, edit the figures in the `table.lt-table` rows in `index.html`; the calculator picks up low, typical and high values from that table automatically — no JavaScript change needed.

## Deploy to GitHub Pages

1. Create a new public repository on GitHub (any name, e.g. `airline-miles-calculator`).
2. Upload the three files (`index.html`, `style.css`, `app.js`) to the repository root. You can drag and drop them in the web interface.
3. Go to repository **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**.
5. Choose branch `main` (or `master`) and folder `/ (root)`, then save.
6. After a minute or two the site is live at `https://<username>.github.io/<repository-name>/`.
