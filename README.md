# City - Auto Use Bypasses

**English** · [Português (BR)](https://github.com/andradeatdev/auto-use-bypasses/blob/main/README.pt-BR.md)

[![Install on Greasy Fork](https://img.shields.io/badge/Install-Greasy_Fork-670000?style=flat-square)](https://greasyfork.org/scripts/608183)
[![Greasy Fork version](https://img.shields.io/greasyfork/v/608183?style=flat-square&label=version)](https://greasyfork.org/scripts/608183)
[![Greasy Fork installs](https://img.shields.io/greasyfork/dt/608183?style=flat-square&label=installs)](https://greasyfork.org/scripts/608183)
[![Greasy Fork rating](https://img.shields.io/greasyfork/rating-count/608183?style=flat-square&label=rating)](https://greasyfork.org/scripts/608183)
[![License](https://img.shields.io/github/license/andradeatdev/auto-use-bypasses?style=flat-square&logo=gnu)](LICENSE)
[![Supported sources](https://img.shields.io/badge/sources-2%20supported-2EA44F?style=flat-square)](docs/HOSTS.md)

> **Want support for a new site?** Open an issue with the links.  
> Something stopped working? Open an issue with the URL, your browser and your userscript manager.

## Table of Contents

- [City - Auto Use Bypasses](#city---auto-use-bypasses)
- [Supported hosts](#supported-hosts)
- [Bypass cache](#bypass-cache)
- [Privacy](#privacy)
- [Related scripts](#related-scripts)
- [Limitations](#limitations)
- [Troubleshooting](#troubleshooting)
- [Report an issue / request a new host](#report-an-issue--request-a-new-host)
- [License](#license)

---

This userscript runs bypass.city and bypass.vip for supported shortlinks. It follows the bypass steps and opens the final destination. It works with [Violentmonkey](https://violentmonkey.github.io/) and Tampermonkey. New hosts will be added over time.

## Supported hosts

See [HOSTS.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.md) for the full list.

Bypass sites being considered for support are in [HOSTS.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.md#planned-bypasses).

## Bypass cache

The script uses a Cloudflare Worker (`https://shortlinks.zencore.fun`) as a shared cache. If another user has already reached the destination through a shortlink, you go straight there.

- **Reading:** when you open a supported shortlink (`linkvertise.com`, `cuttty.com`), the script asks the Worker whether the destination is known. If it is, it navigates there.
- **Writing:** when you land on a final file host (`send.now`, `mega.nz`, ...), the script sends the shortlink and its destination to the Worker. The next visit to that shortlink can then skip the page.

## Privacy

The Worker only gets two URLs (see [Bypass cache](#bypass-cache)):

- The shortlink you opened.
- The destination you reached.

Nothing else is sent. To opt out, block `shortlinks.zencore.fun` in your ad blocker.

## Related scripts

- [Auto Continue Links](https://github.com/andradeatdev/auto-continue-shortlinks) — automates pahe.ink and similar shortlinks.

## Limitations

- For now, only `linkvertise.com` and `cuttty.com` shortlinks are supported.
- A new shortlink works only if bypass.city or bypass.vip handles it. This script follows their lead.
- This script **doesn't solve CAPTCHAs**. You solve them yourself.
- Bypass sites change their pages from time to time. The script may stop working until the next update.
- An ad blocker such as uBlock Origin or AdGuard helps.

## Troubleshooting

For a script that does nothing, a bypass page that doesn't react or a bad destination from the cache, see [TROUBLESHOOTING.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/TROUBLESHOOTING.md).

## Report an issue / request a new host

- **A site stopped working:** open an [issue](https://github.com/andradeatdev/auto-use-bypasses/issues/new) with the shortlink URL, your browser and your userscript manager.
- **A new site should be supported:** open an [issue](https://github.com/andradeatdev/auto-use-bypasses/issues/new) with at least 3 links and the steps.

## License

**GPL-3.0** — © 2026 hdyzen (andradeatdev). Copies, modifications and redistributions must keep the copyright notice and stay under GPL-3.0. See [LICENSE](https://github.com/andradeatdev/auto-use-bypasses/blob/main/LICENSE).
