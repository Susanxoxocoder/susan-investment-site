Deploy-ready Netlify package for Susan Community Finance site
============================================================

Contents:
- Multi-page static site (HTML/CSS)
- Netlify functions (contact.js) that sends email through SendGrid
- netlify.toml configuration included in the repo root

How to deploy on Netlify (via Git):
1. Create a GitHub repository (e.g., susan-investment-site).
2. Commit and push all files from this package to the repo root.
3. On Netlify, click "New site from Git" -> choose Git provider -> select repo -> Deploy site.
4. In Netlify site settings -> Environment -> Add these environment variables:
   - SENDGRID_API_KEY : <your_sendgrid_api_key>
   - TO_EMAIL : support@yourdomain.com
   - FROM_EMAIL : no-reply@yourdomain.com
5. Netlify will detect the functions folder automatically. If using a custom functions directory, set FUNCTIONS directory in netlify.toml or build settings.

How to deploy manually (drag & drop):
- Drag and drop site files to Netlify 'Deploy manually' (the functions won't work with manual drag & drop; use Git-based workflow for functions).

Local testing of functions:
- In local dev, you can run 'netlify dev' (Netlify CLI) to test functions and site locally.

Security notes:
- Keep SENDGRID_API_KEY secret.
- For production KYC workflows, use a secure backend and avoid storing PII in static storage.