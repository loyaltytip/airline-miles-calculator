# Changelog

All notable changes to the Airline Miles Calculator are recorded here. Versions follow semantic versioning. The data date is part of the release because a points valuation is a snapshot, not a permanent fact.

## [1.1.0] - 2026-12-18

First versioned release. The original build went live unversioned on 8 December 2026; this release adds an explicit maintenance record and a stable way for other sites to cite the tool.

### Added

- `CHANGELOG.md`, linked from the calculator footer, so every future data refresh has a dated record.
- A "Cite as" line in the footer with the version, the as-of date and a direct link to the full [airline miles value chart and buying guide](https://www.loyaltytip.com/airline/how-much-are-airline-miles-worth/).
- A version marker in the page header (`Version 1.1 · Updated December 2026`) and in the footer.

### Data

- The value chart remains aligned with The Points Guy's December 2026 valuation table and with the LoyaltyTip value chart. No figures were changed in this release.

### Fixed

- No calculation changes. `app.js` continues to read the chart table as its single source of truth.

## [1.0.0] - 2026-12-08

Initial public release, retrospectively numbered here.

### Added

- Standalone static calculator covering 10 airline programmes: low / typical / high balance values, an award-pricing formula that includes taxes, and an FAQ.
- December 2026 value chart with a source note attributing typical values to The Points Guy's December valuation table.
- GitHub Pages deployment and a README documenting the single-source table and the update procedure.
