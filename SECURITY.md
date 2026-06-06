# Security Policy

This repository contains the source for the Novel Iron Works website
([noveliron.com](https://noveliron.com)), a static site maintained by
CK Technology LLC on behalf of Novel Iron Works.

## Supported Versions

This is a continuously deployed website, not a versioned software release. Only
the current `main` branch and the live production site are supported. Security
fixes are applied to `main` and redeployed.

## Reporting a Vulnerability

If you discover a security vulnerability, please report it privately. **Do not**
open a public GitHub issue or disclose the issue publicly before it has been
addressed.

- Email: **contact@noveliron.com**
- Please include: a description of the issue, the affected URL or file, steps to
  reproduce, and any relevant logs or screenshots.

We will acknowledge your report, investigate, and work on a fix. We appreciate
responsible, coordinated disclosure and will keep you informed of progress.

## Scope

In scope:

- The website source in this repository
- The deployed production site at `noveliron.com`

Out of scope:

- Third-party services the site integrates with (report those to the vendor):
  - Formspree (contact form handling)
  - Google Fonts
  - The CDN serving Alpine.js
- Denial-of-service testing, automated scanning that degrades service, social
  engineering, and physical attacks

## Handling of Submissions

The contact form submits to Formspree. No application database or server-side
user data store is operated as part of this site. Please avoid submitting real
personal data when testing forms.

## Recognition

This is a private client project. We do not run a paid bug bounty, but we are
glad to credit researchers who report valid issues responsibly, on request.
