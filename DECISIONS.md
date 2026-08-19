# Decisions and Trade-offs (DECISIONS.md)

## 1. Why this ingestion strategy over the obvious alternative?
In this design (packaged as Spectra Flow), we highlight **automated browser fingerprint masking and heuristic markup auto-healing** over simple raw headless request agents or static CSS selector scraping.
- **The Obvious (Rejected) Alternative**: Writing simple Axios/Fetch scripts with standard CSS selectors or raw Puppeteer/Playwright instances.
- **Why Rejected**: Modern platforms (like LinkedIn or Naukri) immediately flag default Puppeteer instances due to fingerprint leaks (e.g., `navigator.webdriver`, canvas fingerprints, hardware concurrency mismatches). Additionally, any DOM selector change breaks raw scraping pipelines instantly.
- **Our Strategy**:
  - We emulate natural user behavior profiles (rotating device setups, mouse trajectories, Canvas/WebGL entropy).
  - We use a fallback layout parsing model where if DOM tags change, we map the fields semantically rather than relying strictly on static selectors.

## 2. One trade-off made under the time limit, and what we'd do with a real week?
- **The Trade-off**: For the live sandbox demo, we simulated the API response sequence client-side using asynchronous JavaScript logic rather than setting up a complete proxy-gateway node backend.
- **With a Real Week**:
  - We would implement a live proxy middleware using Node.js/Fastify that fetches and processes a real, low-risk RSS feed or a sandboxed site (e.g., standard RSS job boards), routing traffic through a residential proxy provider.
  - We would integrate full support for automated CAPTCHA solving modules (such as 2Captcha or Puppeteer Stealth solvers).

## 3. Where did you use AI tools, and what did you personally verify or change afterward?
- **AI Tool Usage**: AI was used to draft initial wireframes, scaffold styling structures, and write sample regular expression checks.
- **Verification and Changes**:
  - I verified all custom CSS variables to ensure WCAG color contrast standards are met in both dark and light modes.
  - I personally wrote the logic for the Konami Code sequence matching to prevent event listeners from hogging memory or causing input lag.
  - I adjusted the CSS keyframe transitions to ensure animations remain smooth at 60 FPS without layout shifts (CLS).
