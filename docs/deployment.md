# Deployment

The site builds to static files and is served by NGINX over HTTPS on an NGINX VM on the
**PVE1 Proxmox node** (Proxmox SDN), fronted by Cloudflare. There is no application runtime to
deploy or keep running. All administrative access to the host happens over a private Tailscale
network — SSH is never exposed to the public internet.

## Overview

| | |
|---|---|
| **Build output** | `dist/` (static HTML/CSS/JS) |
| **Transfer** | `tar.gz`/`zip` archive copied via `rclone` over SSH (SFTP) |
| **Transport** | Tailscale (private mesh VPN, key-based SSH, no password) |
| **Host** | NGINX VM on the PVE1 Proxmox node (Proxmox SDN) |
| **Edge** | Cloudflare (Pro plan), proxied DNS, TLS Full (Strict) |
| **Web root** | `/var/www/noveliron.com` |
| **Domains** | `noveliron.com`, `www.noveliron.com` |
| **Staging** | `novel.cktech.dev` |
| **TLS** | acme.sh + Let's Encrypt, DNS-01 validation via a scoped Cloudflare API token |
| **Cert paths** | `/etc/nginx/certs/noveliron.com/fullchain.crt` + `noveliron.com.key` |

## Pipeline

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Inter, system-ui, sans-serif','primaryColor':'#EFF6FF','primaryBorderColor':'#1B2A4A','primaryTextColor':'#1F2937','lineColor':'#B8922A','fontSize':'14px'}}}%%
flowchart TB
    subgraph WS["Dev Workstation — Arch Linux"]
        direction TB
        BUILD["pnpm build<br/>generates dist/"]:::dev
        ARC["tar -czf<br/>archive dist/ contents"]:::dev
        BUILD --> ARC
    end

    subgraph TS["Tailscale — private mesh VPN"]
        RC["rclone copy · SFTP<br/>key-based SSH, no password"]:::edge
    end

    subgraph VM["PVE1 NGINX VM — static origin"]
        direction TB
        TMP["upload archive"]:::host
        WWW["back up, then clean-replace<br/>into /var/www/noveliron.com"]:::host
        RELOAD["fix perms · nginx -t · reload"]:::host
        TMP --> WWW --> RELOAD
    end

    CF["Cloudflare edge<br/>CDN · WAF · TLS"]:::external
    PUB(["Public visitors · HTTPS 443<br/>noveliron.com · www"]):::public

    ARC ==>|"push over Tailscale"| RC
    RC ==> TMP
    RELOAD ==>|"origin pull"| CF
    CF ==>|"serve static site"| PUB

    classDef dev fill:#EFF6FF,stroke:#1B2A4A,stroke-width:1.5px,color:#1F2937;
    classDef edge fill:#B8922A,stroke:#0F1D35,stroke-width:1.5px,color:#FFFFFF;
    classDef host fill:#1B2A4A,stroke:#B8922A,stroke-width:1.5px,color:#FFFFFF;
    classDef public fill:#F8FAFC,stroke:#6B7280,stroke-width:1.5px,color:#1F2937;
    classDef external fill:#FFF7ED,stroke:#D4A832,stroke-width:1.5px,color:#9A3412;
```

Public visitors reach the site through Cloudflare over HTTPS (443); Cloudflare pulls from the
NGINX origin on the PVE1 VM. The deploy and management path is entirely private: the
workstation connects to the VM by its Tailscale address using key-based SSH, so port 22 is
never published to the internet. See [cloudflare.md](cloudflare.md) for the edge and
[security.md](security.md) for the full network posture and CrowdSec setup.

## Build

```bash
pnpm build
```

This produces a complete static site in `dist/`.

## Transfer & Deploy

Archive the **contents** of `dist/` (so `index.html`, `_astro/`, `about/`, `services/`, etc.
sit at the archive root — no nested `dist/` folder), push it to the VM with `rclone` over its
SSH/SFTP backend (the remote points at the VM's Tailscale hostname and uses key-based auth),
then back up the current site, clean-replace into the web root, and fix permissions:

```bash
# 1. Build and archive (contents of dist/ at the archive root)
pnpm build
tar -czf noveliron.tar.gz -C dist .

# 2. Copy to the VM over Tailscale (rclone SFTP remote)
rclone copy noveliron.tar.gz pve1-web:/tmp/

# 3. On the VM: back up, clean-replace into the web root, fix permissions, reload
ssh pve1-web '
  sudo tar czf /tmp/noveliron-prev-$(date +%F).tar.gz -C /var/www/noveliron.com . &&
  sudo rm -rf /var/www/noveliron.com/* &&
  sudo tar -xzf /tmp/noveliron.tar.gz -C /var/www/noveliron.com/ &&
  sudo chown -R nginx:nginx /var/www/noveliron.com &&
  sudo find /var/www/noveliron.com -type d -exec chmod 755 {} \; &&
  sudo find /var/www/noveliron.com -type f -exec chmod 644 {} \; &&
  rm /tmp/noveliron.tar.gz &&
  sudo nginx -t && sudo systemctl reload nginx
'
```

`pve1-web` is the Tailscale host (configured both as an `rclone` SFTP remote and an SSH host
alias; the exact alias is a documented convention — use whatever name the tailnet/SSH config
defines). Because SSH is key-based and Tailscale-only, no passwords or public ingress are
involved. A clean wipe-and-replace is intentional so removed files do not linger; a timestamped
backup is taken first. The local archive is ignored by git — clean it up after deploying.

### Verify live

```bash
curl -sI https://noveliron.com/ | head -1            # 200
curl -sI https://www.noveliron.com/ | head -1        # 200
```

Then visually check `https://noveliron.com/about/`, `https://noveliron.com/services/`, and
`https://noveliron.com/contact/` (confirm the contact form renders and posts to Formspree).

## NGINX Configuration

Install the production server block once, then reload after any change:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

### What the config does

- **HTTP → HTTPS redirect** for both hostnames.
- **Main site** (`noveliron.com`, `www.noveliron.com`):
  - TLS via the Let's Encrypt origin certificate (the same cert Cloudflare validates for Full
    (Strict) — see [cloudflare.md](cloudflare.md#tls-full-strict)).
  - Security headers: `X-Frame-Options`, `X-Content-Type-Options`, `X-XSS-Protection`,
    `Referrer-Policy`.
  - Gzip for text assets (`text/html`, `text/css`, `application/javascript`).
  - 1-year immutable cache for hashed `/_astro/` assets; 30-day cache for images.
  - `try_files $uri $uri/ =404` so clean URLs resolve to the generated files.
- **Origin lock-down** — the VM only accepts 443 from Cloudflare; everything else is
  default-deny at the host firewall (see [security.md](security.md)).

There is no help subdomain and no downloads area for this site.

## TLS Certificates

Certificates are issued and renewed automatically with [acme.sh](https://github.com/acmesh-official/acme.sh)
against Let's Encrypt, using **DNS-01** validation through the **Cloudflare API**:

- A single certificate covers `noveliron.com` and `www.noveliron.com`.
- DNS-01 (rather than HTTP-01) means the challenge is satisfied by creating TXT records in
  Cloudflare DNS — no inbound HTTP exposure is needed to validate, which suits the locked-down
  network posture and the proxied (orange-cloud) records.
- acme.sh authenticates to Cloudflare with a **scoped API token** (`dns_cf`). The token is
  least-privilege: **Zone.DNS:Edit + Zone.Read**, scoped to the `noveliron.com` zone only. The
  credentials live in acme.sh's environment on the VM (`CF_Token`, `CF_Account_ID`) and are
  never committed to this repo.
- Renewals are automatic (acme.sh cron); the deploy hook reloads NGINX after a new cert is
  installed.

This is the same certificate NGINX presents to Cloudflare as the **origin certificate** for
TLS Full (Strict) — see [cloudflare.md](cloudflare.md#tls-full-strict).

### DNS-01 Flow

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Inter, system-ui, sans-serif','primaryColor':'#EFF6FF','primaryBorderColor':'#1B2A4A','primaryTextColor':'#1F2937','lineColor':'#B8922A','fontSize':'14px'}}}%%
flowchart TB
    subgraph VM["PVE1 NGINX VM"]
        direction TB
        ACME["acme.sh<br/>DNS-01 renewer · dns_cf"]:::host
        NGX["NGINX<br/>loads fullchain.crt + key"]:::host
    end

    LE["Let's Encrypt<br/>ACME CA"]:::external
    TOKEN["Cloudflare API token<br/>Zone.DNS edit + Zone.Read"]:::external
    DNS["Cloudflare DNS zone<br/>noveliron.com"]:::external

    ACME ==>|"1 · order cert,<br/>request DNS-01 challenge"| LE
    LE -.->|"2 · challenge token"| ACME
    ACME ==>|"3 · auth with CF_Token + CF_Account_ID"| TOKEN
    TOKEN ==>|"4 · write TXT<br/>_acme-challenge"| DNS
    LE -.->|"5 · query TXT + validate"| DNS
    LE ==>|"6 · issue certificate"| ACME
    ACME -.->|"7 · reloadcmd: reload nginx"| NGX

    classDef host fill:#1B2A4A,stroke:#B8922A,stroke-width:1.5px,color:#FFFFFF;
    classDef external fill:#FFF7ED,stroke:#D4A832,stroke-width:1.5px,color:#9A3412;
```

The challenge is proven entirely over outbound calls and DNS records — Let's Encrypt only ever
reads a public TXT record, so the VM needs no inbound HTTP for validation.

### Cloudflare DNS Setup (one-time)

To let acme.sh prove domain control via DNS-01, create a scoped Cloudflare API token, then
point acme.sh at it.

1. **Create a scoped API token** in the Cloudflare dashboard (My Profile → API Tokens →
   Create Token → Custom token). Grant least privilege, scoped to the `noveliron.com` zone:
   - `Zone` → `DNS` → `Edit`
   - `Zone` → `Zone` → `Read`
   - Zone Resources: `Include` → `Specific zone` → `noveliron.com`

2. **Export the credentials** in acme.sh's environment on the VM (keep them out of the repo):

   ```bash
   export CF_Token="<scoped-api-token>"
   export CF_Account_ID="<cloudflare-account-id>"
   ```

3. **Issue** the single certificate covering both names:

   ```bash
   acme.sh --issue --dns dns_cf \
     -d noveliron.com \
     -d www.noveliron.com
   ```

4. **Install** it where NGINX reads, with a reload hook so renewals take effect automatically:

   ```bash
   acme.sh --install-cert -d noveliron.com \
     --key-file       /etc/nginx/certs/noveliron.com/noveliron.com.key \
     --fullchain-file /etc/nginx/certs/noveliron.com/fullchain.crt \
     --reloadcmd      "sudo nginx -t && sudo systemctl reload nginx"
   ```

acme.sh installs a cron entry during setup, so subsequent renewals (and the NGINX reload) run
unattended.

The certificate paths NGINX reads from (the CK house convention):

```
/etc/nginx/certs/noveliron.com/fullchain.crt
/etc/nginx/certs/noveliron.com/noveliron.com.key
```

## Access & Network Posture

- **Tailscale** provides a private mesh network between the dev workstation and the PVE1 NGINX
  VM. All SSH and deploy traffic rides this overlay.
- **SSH** uses key-based authentication only (no password auth). Port 22 is not exposed to the
  public internet — the VM is reachable for administration only via its Tailscale address.
- **Public ingress** is limited to the web traffic NGINX serves over HTTPS, fronted by
  Cloudflare and accepted only from Cloudflare on 443. See [security.md](security.md) and
  [cloudflare.md](cloudflare.md).
