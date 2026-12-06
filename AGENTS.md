
- Messe page (src/pages/Messe.tsx) renders standalone when hostname starts with "messe." or path starts with /messe; leads go through notify-inquiry with source="messe" + campaign — reuses the existing inquiry system instead of a second backend.
- Keep all prices exclusively in src/data/priceData.ts; the cost calculator must derive every amount from it so pricing is never duplicated.
- Keep guide articles in src/data/guideData.ts and use each article's optional canonical service path to avoid publishing duplicate guide/service content.
- Lazy-load every page route, including the homepage, so marketing pages never download unrelated page bundles.
