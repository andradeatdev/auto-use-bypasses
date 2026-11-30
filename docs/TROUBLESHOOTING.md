# Troubleshooting

**English** · [Português (BR)](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/TROUBLESHOOTING.pt-BR.md)

## Table of Contents

- [The script does nothing on a page](#the-script-does-nothing-on-a-page)
- [A CAPTCHA appears](#a-captcha-appears)
- [The bypass page stops working](#the-bypass-page-stops-working)
- [The cache sends me to a wrong or broken destination](#the-cache-sends-me-to-a-wrong-or-broken-destination)
- [A new shortlink doesn't work](#a-new-shortlink-doesnt-work)
- [Still not working?](#still-not-working)

## The script does nothing on a page

1. Make sure the script is enabled in your userscript manager ([Violentmonkey](https://violentmonkey.github.io/) or Tampermonkey).
2. Confirm the host is in the [supported hosts](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.md) list.
3. If you use an ad blocker or privacy extension, disable it for that page and try again.

## A CAPTCHA appears

The script **doesn't solve CAPTCHAs**: you solve them yourself. Once you do, the script carries on.

## The bypass page stops working

Bypass sites change their pages. If the script no longer reacts on bypass.city or bypass.vip, wait for an update or report the URL so it can be checked.

## The cache sends me to a wrong or broken destination

The cache is shared with other users. To see whether it's causing the problem, block `shortlinks.zencore.fun` in your ad blocker and try the shortlink again. If it works without the cache, [report the shortlink](#still-not-working).

## A new shortlink doesn't work

Only hosts in [HOSTS.md](https://github.com/andradeatdev/auto-use-bypasses/blob/main/docs/HOSTS.md) are supported. To request a new one, open an issue with at least 3 links and the steps.

## Still not working?

Open an [issue](https://github.com/andradeatdev/auto-use-bypasses/issues/new) with the URL of the shortlink, the bypasser page, your browser and your userscript manager.
