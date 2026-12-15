# Muhammad Waleed Khan — Portfolio

Static, accessible portfolio website deployed on Vercel.

## Run locally

Serve directory over HTTP (case-study pages load shared JSON data):

    python -m http.server 4173

Open http://localhost:4173.

## Source

- HTML, CSS, and vanilla JavaScript; no package manager or build step.
- Project case studies live under projects/<slug>/.
- projects/case-study-data.json holds evidence-based project details.
- assets/ contains the portrait, résumé, project samples, social preview, and favicon.

The site is connected to the main branch of the Portfolio GitHub repository; a push to that branch triggers Vercel production deployment.


