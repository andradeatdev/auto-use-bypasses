// ==UserScript==
// @name               City - Auto use bypasses
// @namespace          https://greasyfork.org/users/821661
// @version            0.0.2
// @description        Auto-use bypasses (bypass.city and similar bypasses): clicks continue/download buttons, and stores reached destinations on Cloudflare Worker for instant next-time access.
// @author             hdyzen
//
// From: Bypasses
// @match              https://bypass.city/*
// @match              https://bypass.vip/*
// 
// From: Shortlinks
// @match              https://linkvertise.com/*
// @match              https://cuttty.com/*
//
// @run-at             document-start
// @icon               https://www.google.com/s2/favicons?domain=bypass.city
//
// @grant              GM_xmlhttpRequest 
// 
// @connect            shortlinks.zencore.fun
//
// @copyright          2024-2026 hdyzen (andradeatdev) — https://github.com/andradeatdev/auto-use-bypasses/
// @license            GPL-3.0
// @homepageURL        https://github.com/andradeatdev/auto-use-bypasses/
// ==/UserScript==

// Copyright (C) 2026 hdyzen (andradeatdev). This script is free software:
// you may copy, modify and redistribute it only under the GNU General Public
// License v3. Source and this notice must be kept intact (GPL-3.0, §4–§5).

// Planed bypasses:
// https://keybypass.net/
// https://bypass-links.com/
// https://linkvertise-bypass.com/
// https://bypass.link/
// https://unshorten.it/

const safe = {
    run(fn, spec = {}) {
        const { onError = console.error } = spec;
        const fail = (error) => { onError(error); };

        try {
            const result = fn();
            return typeof result?.then === "function" ? result.then(undefined, fail) : result;
        } catch (error) {
            fail(error);
        }
    },

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
};

const observer = {
    OPTIONS: { childList: true, subtree: true, attributes: true, characterData: true },
    callbacks: new Set(),
    mutations: new MutationObserver((records) => observer.executor(records)),
    running: false,
    queue: [],
    isScheduled: false,
    pending: new Set(),
    attached: new WeakSet(),

    drain() {
        for (const record of this.mutations.takeRecords()) this.queue.push(record);
    },

    executor(records) {
        for (const record of records) this.queue.push(record);
        this.schedule();
    },

    flush() {
        this.isScheduled = false;
        this.drain();

        const records = this.queue;
        this.queue = [];
        if (records.length === 0) return;

        for (const callback of this.callbacks) safe.run(() => callback(records));

        this.mutations.takeRecords();
    },

    schedule() {
        if (this.isScheduled) return;
        this.isScheduled = true;

        const run = () => { if (this.isScheduled) this.flush(); };
        requestAnimationFrame(run);
        setTimeout(run, 200);
    },

    observe() {
        if (this.running) return;
        this.running = true;
        this.mutations.observe(document.documentElement, this.OPTIONS);

        for (const root of this.pending) this.mutations.observe(root, this.OPTIONS);
        this.pending.clear();
    },

    change(callback) {
        this.observe();
        this.callbacks.add(callback);
        return () => this.callbacks.delete(callback);
    },
};

const dom = {
    watch(selector, handler, spec = {}) {
        const { limit = Infinity, root = document } = spec;

        const seen = new WeakSet();

        let handled = 0;
        let isStopped = false;
        let isRunning = false;
        let isDirty = false;

        const visit = async (node) => {
            if (seen.has(node)) return;

            const result = await safe.run(() => handler(node));
            if (result?.stop === true) return stop();
            if (result?.continue === true) return;

            seen.add(node);
            if (++handled >= limit) stop();
        };

        const sweep = async () => {
            const found = this.select(selector, { root });

            for (const node of found) {
                if (isStopped) break;
                await visit(node);
            }
        };

        const run = async () => {
            if (isStopped) return;
            if (isRunning) { isDirty = true; return; }

            isRunning = true;
            await safe.run(sweep);
            isRunning = false;

            if (isDirty) { isDirty = false; run(); }
        };

        const stopChanges = observer.change(run);

        const stop = () => {
            isStopped = true;
            stopChanges();
        };

        run();
        return stop;
    },

    find(selector, spec = {}) {
        const { match, timeout = 0, root } = spec;
        const { promise, resolve, reject } = Promise.withResolvers();

        let timer;
        let stop = () => { };

        if (timeout > 0) {
            timer = setTimeout(() => {
                stop();
                reject(new Error(`Timeout of ${timeout}ms reached waiting for: ${typeof selector === "string" ? selector : "<element>"}`));
            }, timeout);
        }

        stop = this.watch(selector, node => {
            clearTimeout(timer);
            resolve(node);
            return { stop: true };
        }, { match, root });

        return promise;
    },

    async finds(selectors, spec = {}) {
        const entries = Object.entries(selectors);
        const nodes = await Promise.all(entries.map(([, target]) => this.find(target, spec)));
        return Object.fromEntries(entries.map(([key], i) => [key, nodes[i]]));
    },

    *select(target, spec = {}) {
        const { root = document } = spec;
        const nodes = root.querySelectorAll(target);

        for (const node of nodes) {
            if (node?.isConnected) yield node;
        }
    },
};

const net = {
    request(url, spec = {}) {
        if (typeof url !== "string") throw new TypeError("[net.request] Missing `url` argument");

        const { method = "GET", headers = {}, data, timeout, overrideMimeType, responseType = "text", anonymous } = spec;

        const fail = (reason) => ({
            ok: false,
            status: 0,
            url,
            error: new Error(`[net.request] ${reason}: ${url}`),
        });

        const { promise, resolve } = Promise.withResolvers();

        GM_xmlhttpRequest({
            method,
            url,
            headers,
            responseType,
            data,
            timeout,
            overrideMimeType,
            anonymous,
            onload: (response) => resolve({
                ok: response.status >= 200 && response.status < 300,
                status: response.status,
                url: response.finalUrl ?? url,
                data: response.response,
            }),
            onerror: (failure) => resolve(fail(failure?.error || "falha de rede")),
            ontimeout: () => resolve(fail("timeout")),
            onabort: () => resolve(fail("abortado")),
        });

        return promise;
    },

    json(method, url, body) {
        return this.request(url, {
            method,
            data: body && JSON.stringify(body),
            headers: { "Content-Type": "application/json" },
            responseType: "json",
        });
    },
};

const worker = {
    url: "https://shortlinks.zencore.fun",
    links: {
        find(href) {
            return net.json("GET", `${worker.url}/api/check?url=${encodeURIComponent(href)}`);
        },

        save(href, destination) {
            return net.json("POST", `${worker.url}/api/save`, { shortlink: href, destination });
        },
    },
};

const bypass = {
    finalDomains: [
        "send.now",
        "1fichier.com",
        "1024tera.com",
        /^(\w+\.)?gdflix\.(\w+)$/,
        "mega.nz",
        "vik1ngfile.site",
        "vikingfile.com",
        "pahe.plus",
        "filecrypt.cc",
        "ouo.io",
        "ouo.press",
        /^rentry.(org|co)$/,
        "bzzhr.to",
        "pixeldrain.com",
        "workupload.com",
        "datanodes.to",
        "gofile.io",
        "mxdrop.click",
        "uploadhaven.com",
        "flycutlink.com",
        "drive.google.com",
        "driveseed.org",
        "www.mediafire.com",
        "hexload.com",
        "fileserve.com",
        "katfile.com",
        "clicknupload.click",
        "ddownload.com",
        "down.fast-down.com",
        "down.mdiaload.com",
        "usersdrive.com",
        "megaup.net",
        "nitroflare.com",
        "modsfire.com",
    ],

    run(href) {
        if (!worker.url) return;

        this.cache(href);
        this.listener(href);
    },

    trusted(hostname) {
        return this.finalDomains.some(domain => {
            if (typeof domain === "string") return hostname === domain;
            if (domain instanceof RegExp) return domain.test(hostname);

            return false;
        });
    },

    async cache(href) {
        const { data } = await worker.links.find(href);
        if (data?.status !== "ok" || !data.destination) return false;

        const url = new URL(data.destination);
        if (url.protocol !== "https:" || !this.trusted(url.hostname)) return false;
        if (url.href === location.href) return false;

        this.navigate(url.href);
        return true;
    },

    listener(href) {
        if (typeof navigation === "undefined") return;
        navigation.addEventListener("navigate", (event) => {
            if (event.info === "bypass_link") return;
            if (!event.cancelable || event.downloadRequest || event.hashChange) return;

            const dest = new URL(event.destination.url);
            if (dest.href === href) return;

            if (this.trusted(dest.hostname)) {
                event.preventDefault();
                this.save(href, dest.href);
            }
        });
    },

    navigate(destination) {
        if (typeof navigation === "undefined") return;
        navigation.navigate(destination, { info: "bypass_link" });
    },

    async save(href, destination) {
        if (typeof href !== "string" || typeof destination !== "string" || href === destination) {
            return;
        }

        const result = await Promise.race([worker.links.save(href, destination), safe.sleep(5000)]);
        if (result && result.data?.status !== "ok") console.error(result.data ?? result.error);
        this.navigate(destination);
    },
};

const bypasses = {
    async add(bypasser, options) {
        if (bypasser === location.hostname) {
            const search = new URLSearchParams(location.search);
            if (!search.has("bypass")) return;

            const bypassParam = search.get("bypass");
            bypass.run(bypassParam);

            options.continue?.({ shortlink: bypassParam });
            return;
        }

        const { supported, path = "/" } = options;
        const { pathname, search, hash } = location;

        for (const [host, re] of Object.entries(supported)) {
            if (host === location.hostname && re.test(pathname + search + hash)) {
                if (await bypass.cache(location.href)) return;

                const bypassURL = new URL(path, `https://${bypasser}`);

                bypassURL.searchParams.set("bypass", location.href);
                location.assign(bypassURL.href);

                return;
            }
        }
    },
};

bypasses.add("bypass.city", {
    path: "/bypass",
    supported: {
        "linkvertise.com": /^\/(?:access\/)?\d+\/\w+$/,
        "cuttty.com": /^\/[A-Za-z0-9_-]{3,}$/,
    },

    async continue({ shortlink }) {
        const link = await dom.find("#open-bypassed-link[href]");
        bypass.save(shortlink, link.href);
    },
});

bypasses.add("bypass.vip", {
    supported: {
        "linkvertise.com": /^\/(?:access\/)?\d+\/\w+$/,
        "cuttty.com": /^\/[A-Za-z0-9_-]{3,}$/,
    },

    async continue({ shortlink }) {
        await safe.sleep(1000);

        const { bypassInput, submitButton } = await dom.finds({
            bypassInput: "#bypassInput",
            submitButton: "#submitButton",
        });

        bypassInput.value = shortlink;
        bypassInput.dispatchEvent(new InputEvent("input"));

        submitButton.click();

        const link = await dom.find("#popup-body a[href][target='_blank']");
        bypass.save(shortlink, link.href);
    },
});