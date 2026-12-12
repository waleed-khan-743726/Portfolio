# Portfolio V2 audit and delivery notes

## Existing application

- Architecture: static HTML, CSS, and vanilla JavaScript; no framework, package manifest, build command, or dependency installation is required.
- Hosting: static Vercel project connected to the main branch of waleed-khan-743726/Portfolio.
- Existing design: editorial monochrome layout, portrait hero, large display typography, light/dark section changes, dark skills block, blue circular contact action, and oversized footer statement.
- Existing interactions: anchor navigation, responsive menu, and intersection-based reveal animations.
- Existing assets: portrait variants, résumé PDF, and résumé link. Original cards depended on a remote image and several used decorative artwork instead of project evidence.

## Problems identified

### Content and evidence

- The impact panel said “Millions phone records classified,” which could be read as a completed throughput result. The résumé describes capacity to process millions. V2 states “designed for million-record scale.”
- The earlier drone card said physical flight testing was outstanding. The developer confirmed the project was assembled and flown. The latest repository README describes a later/current code snapshot as not physically flown. V2 reflects the developer clarification without a numeric flight count or absolute latency claim.
- The uCapacity résumé lists aerospace datasets, but previously supplied context also mentions property/real-estate data. V2 lists role, employer, and résumé dates only; duties are left unpublished pending clarification.
- The résumé lists the degree as 2022–2026 without confirming completion status. V2 preserves the dates without describing the degree as completed or expected.
- The three certification names match the résumé; certificate artifacts or verification URLs were not found.
- A public movie recommendation repository has a Streamlit app that expects serialized data files missing from its repository snapshot. The portfolio describes the notebook/app and labels the hosted demo unavailable.
- HR analytics and Islamabad property-analysis assets were not found among local files or the connected GitHub repository list, so those projects were not invented or added.
- The LinkedIn URL is copied from the résumé’s embedded link. Automated HTTP access was blocked by LinkedIn (status 999), so its current canonical destination still needs manual confirmation.

### Design and experience

- No project filtering or dedicated case-study pages existed.
- The first project image was remote; other cards used abstract artwork without consistently labelling it conceptual.
- The hero offered no direct résumé action or focused availability statement.
- Some achievement wording implied completed scale without a source.
- Keyboard focus and mobile-menu escape behavior needed explicit treatment.

### Technical, accessibility, and SEO

- No favicon, sitemap, robots file, canonical URL, structured person metadata, or social preview image was present in the source.
- The site uses external Google Fonts; images and core layout should remain useful if those fonts are unavailable.
- Reveal transitions hid content until JavaScript intersection events. V2 keeps no-JavaScript content visible and only enables reveals when the observer is available.
- Local source is a copied working directory with no Git metadata. GitHub is the canonical history; commit V2 against its current main tree.

## V2 changes

- Preserves the existing editorial visual identity and static deployment.
- Refines hero copy, adds CV and contact actions, and makes availability clear.
- Adds six accessible project filters and eight project case-study routes.
- Adds genuine repository screenshots for crack segmentation and NavLab.
- Separates segmentation metrics from physical measurement accuracy.
- Describes the voice platform as designed for large-volume processing, not as a verified record count.
- Adds a sanitized architecture view for private enterprise work.
- Updates skills to résumé- and repository-supported tools.
- Adds favicon, Open Graph/Twitter preview, canonical metadata, Person JSON-LD, sitemap.xml, and robots.txt.
- Keeps the résumé downloadable without changing its content.

## Evidence and remaining confirmation

- Concrete Crack Detection: public README, reported metrics, and sample outputs checked.
- NavLab: public README, benchmark experiment summary, and simulator screenshot checked.
- Urdu voice emotion: public README and implementation entry points checked; no public evaluation metrics found.
- Movie recommendation: notebook and Streamlit source checked; serialized runtime files absent.
- Drone: latest repository documentation checked; developer clarification records physical flight testing, but no count was provided.
- uCapacity responsibilities remain unpublished until the aerospace-versus-real-estate discrepancy is resolved.
- LinkedIn is copied from the résumé but requires manual URL confirmation.
- No HR dashboard, real-estate notebook, drone photo/video, or certificate verification files were located.

## Quality checks

The site is static and has no production build step. Serve it over HTTP for verification because project pages load shared JSON data; opening a nested page with file:// is blocked by browser cross-origin rules. Functional, responsive, link, and browser-console checks should be completed against the live preview before replacing production.


