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

This userscript automates bypass.city and bypass.vip on supported shortlinks. It follows the bypass steps and opens the final destination for you. It works with [Violentmonkey](https://violentmonkey.github.io/) and Tampermonkey, and more hosts will be added over time.

## Supported hosts

See [HOSTS.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.md) for the full list of supported hosts.

Bypass sites under consideration are listed in [HOSTS.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.md#planned-bypasses).

## Bypass cache

The script uses a Cloudflare Worker (`https://shortlinks.zencore.fun`) as a shared cache. When a shortlink has already been bypassed by another user, you go straight to the final URL.

- **Reading:** when you open a supported shortlink (`linkvertise.com`, `cuttty.com`), the script asks the Worker whether the final destination is already known. If it is, the script navigates straight there.
- **Writing:** when your navigation reaches a final file host (`send.now`, `mega.nz`, ...), the script sends the shortlink you visited and the destination you reached to the Worker, so later visits to the same shortlink go directly to the destination.

## Privacy

The only data shared with the Worker (see [Bypass cache](#bypass-cache)) is:

- The shortlink URL you are visiting.
- The destination URL your navigation reached.

No other data is sent. To opt out, block `shortlinks.zencore.fun` in your ad blocker.

## Related scripts

- [Auto Continue Links](https://github.com/andradeatdev/auto-continue-shortlinks) — automates pahe.ink and similar shortlinks.

## Limitations

- Only `linkvertise.com` and `cuttty.com` shortlinks are supported for now.
- New shortlinks are only supported when the bypass sites support them. The script depends on the bypasses.
- This script **does not solve CAPTCHAs**. You still need to solve them manually.
- Bypass sites can change their pages, so the script may stop working until the next update.
- Using an ad blocker such as uBlock Origin or AdGuard is recommended.

## Troubleshooting

Common problems (script not doing anything, bypass page not reacting, wrong destination from the cache) are in [TROUBLESHOOTING.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/TROUBLESHOOTING.md).

## Report an issue / request a new host

- **A site stopped working:** open an [issue](https://github.com/andradeatdev/auto-use-bypasses/issues/new) with the shortlink URL, your browser and your userscript manager.
- **A new site should be supported:** open an [issue](https://github.com/andradeatdev/auto-use-bypasses/issues/new) with at least 3 links and the steps.

## License

**GPL-3.0** — © 2026 hdyzen (andradeatdev). If you copy, modify or redistribute this script, you must keep the copyright notice and the source code under GPL-3.0. See [LICENSE](https://github.com/andradeatdev/auto-use-bypasses/blob/main/LICENSE).
