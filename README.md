# Logan Solaman — Luxury Static Site

Clean luxury editorial redesign of logansolaman.com (Muwa Niseko + Six Senses Kyoto grammar). Static, self-contained, no build step.

Preview: https://logansolamanhermes.github.io/logansolaman-luxury/

## Later: point logansolaman.com here
1. In this repo: Settings → Pages → Custom domain → `logansolaman.com` (adds CNAME file), enforce HTTPS after cert issues.
2. Cloudflare zone logansolaman.com: apex A records → GitHub Pages IPs 185.199.108.153 / .109.153 / .110.153 / .111.153 (DNS-only); www CNAME → logansolamanhermes.github.io (DNS-only).
3. Note: this homepage-only repo would replace the current multi-page site (cases/tools/services/privacy/Canada) unless those pages are migrated first. Do not cut over until subpages are ported or redirects planned.
4. Rollback: repoint Pages custom domain / DNS back to logansolamanhermes/logansolaman repo (tag pre-logan-exe-20261228).
