# Adding a case study

1. Copy `_template.md` and rename it to the client, in lower case with hyphens, e.g. `roma-finance.md`. The file name becomes the web address: `/case-studies/roma-finance`.
2. Fill in the fields at the top. Only `title`, `client` and `summary` are required, but `challenge`, `solution` and `result` (a sentence or two each) are what visitors read, so fill those in too.
3. Put a poster image (16:9, at least 1600px wide, JPEG) in `/public/case-studies/` and set `poster` to its path. Cards crop it tall, so set `posterPosition` (e.g. `"80% 50%"`) if the person isn't in the middle.
4. Optional: write a longer story below the closing `---` line.

Sectors must be one of: Fintech, Payments, Lending, Wealthtech, Investment, Financial services, B2B software. The site won't build if a sector is misspelt, so you'll know straight away.

The sector filter on the Case studies page appears once there are 6 case studies (change `MIN_CASE_STUDIES_FOR_FILTER` in `src/lib/site.ts`).

Files starting with `_` are ignored.
