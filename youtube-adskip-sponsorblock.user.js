// ==UserScript==
// @name         YouTube: Ad Skip + SponsorBlock
// @namespace    https://github.com/Sang-gg
// @version      2.1.0
// @description  Instant ad skip, anti-adblock purge, player-payload ad strip, Shorts ad observer, SponsorBlock auto-skip.
// @author       Pan
// @match        https://www.youtube.com/*
// @match        https://www.youtube-nocookie.com/*
// @exclude      https://*.youtube.com/live_chat*
// @exclude      https://*.youtube.com/tv*
// @icon         https://i.ibb.co/X95g5gp/Gemini-Generated-Image-ff924d8fa27e1a57-clean-1-1-1.png
// @run-at       document-start
// @grant        GM_xmlhttpRequest
// @connect      sponsor.ajay.app
// @updateURL    https://raw.githubusercontent.com/Sang-gg/youtube-script/main/youtube-adskip-sponsorblock.user.js
// @downloadURL  https://raw.githubusercontent.com/Sang-gg/youtube-script/main/youtube-adskip-sponsorblock.user.js
// ==/UserScript==

(function () {
    'use strict';

    const FLAG = '__YT_ADSB_FULL__';
    if (window[FLAG]) return;
    window[FLAG] = true;

    const CFG = {
        adSkip: true,
        sponsorBlock: true,
        skipCategories: ['sponsor', 'intro', 'outro', 'interaction', 'selfpromo']
    };

    const AD_SELECTORS = [
        '#masthead-ad',
        '#player-ads',
        '.video-ads.ytp-ad-module',
        '.ytp-ad-overlay-container',
        '.ytp-ad-image-overlay',
        '.ytp-ad-progress-list',
        '.ytp-ad-overlay-slot',

        'ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"]',
        'ytd-engagement-panel-section-list-renderer[target-id*="ads"]',
        '#panels ytd-ads-engagement-panel-content-renderer',
        'yt-mealbar-promo-renderer',
        'tp-yt-paper-dialog:has(yt-mealbar-promo-renderer)',
        'ytd-popup-container:has(a[href="/premium"])',
        'ytd-banner-promo-renderer',
        'ytd-statement-banner-renderer',

        'ytd-ad-slot-renderer',
        'ytd-in-feed-ad-layout-renderer',
        'ytd-promoted-sparkles-web-renderer',
        'ytd-promoted-sparkles-text-search-renderer',
        'ytd-search-pyv-renderer',
        'ytd-promoted-video-renderer',
        'ytd-compact-promoted-video-renderer',
        'ytd-display-ad-renderer',
        'ytd-rich-item-renderer:has(ytd-ad-slot-renderer)',
        'ytd-rich-item-renderer:has(ytd-display-ad-renderer)',
        'ytd-rich-section-renderer:has(ytd-statement-banner-renderer)',
        '#related ytd-ad-slot-renderer',

        'ytd-reel-video-renderer[is-ad]',
        'ytd-reel-video-renderer:has(ytd-ad-slot-renderer)',

        'ytd-consent-bump-v2-renderer'
    ];

    function injectStyles() {
        if (document.getElementById('yt-adsb-css')) return;
        const s = document.createElement('style');
        s.id = 'yt-adsb-css';
        s.textContent = `${AD_SELECTORS.join(', ')} { display: none !important; opacity: 0 !important; pointer-events: none !important; }`;
        (document.head || document.documentElement).appendChild(s);
    }

    (function killPlayerAds() {
        const W = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
        if (W.__YT_ADSB_JSON_PATCHED__) return;

        const scrub = (obj, depth) => {
            if (!obj || typeof obj !== 'object' || depth > 4) return;
            if ('adPlacements' in obj) obj.adPlacements = [];
            if ('playerAds' in obj) obj.playerAds = [];
            if ('adSlots' in obj) obj.adSlots = [];
            if ('adBreakHeartbeatParams' in obj) obj.adBreakHeartbeatParams = '';
            if (obj.playerResponse && typeof obj.playerResponse === 'object') scrub(obj.playerResponse, depth + 1);
            if (obj.player && typeof obj.player === 'object') scrub(obj.player, depth + 1);
        };

        const origParse = W.JSON.parse;
        W.JSON.parse = function (text, reviver) {
            const out = origParse.call(this, text, reviver);
            try { scrub(out, 0); } catch (e) {}
            return out;
        };

        try {
            let _pr = W.ytInitialPlayerResponse;
            if (_pr) scrub(_pr, 0);
            Object.defineProperty(W, 'ytInitialPlayerResponse', {
                configurable: true,
                get() { return _pr; },
                set(v) { try { scrub(v, 0); } catch (e) {} _pr = v; }
            });
        } catch (e) {}

        const patchGetter = () => {
            const p = document.getElementById('movie_player');
            if (!p || p.__yt_adsb_patched) return;
            if (typeof p.getPlayerResponse === 'function') {
                const orig = p.getPlayerResponse.bind(p);
                p.getPlayerResponse = function () {
                    const r = orig();
                    try { scrub(r, 0); } catch (e) {}
                    return r;
                };
                p.__yt_adsb_patched = true;
            }
        };
        setInterval(patchGetter, 1000);

        W.__YT_ADSB_JSON_PATCHED__ = true;
    })();

    let adSaved = null;

    function handleAds() {
        if (!CFG.adSkip) return;

        const modal = document.querySelector(
            'ytd-enforcement-message-view-model, tp-yt-paper-dialog:has(ytd-enforcement-message-view-model)'
        );
        if (modal) {
            const container = modal.closest('ytd-popup-container') || modal;
            container.remove();
            document.querySelectorAll('tp-yt-iron-overlay-backdrop').forEach(b => b.remove());
            const v = document.querySelector('video.html5-main-video') || document.querySelector('video');
            if (v && v.paused) { try { v.play(); } catch (e) {} }
        }

        const player = document.getElementById('movie_player') || document.querySelector('.html5-video-player');
        const isAd = player && (player.classList.contains('ad-showing') || player.classList.contains('ad-interrupting'));
        const video = document.querySelector('video.html5-main-video') || document.querySelector('video');

        if (isAd && video) {
            if (!adSaved) adSaved = { rate: video.playbackRate, muted: video.muted, volume: video.volume };
            try {
                video.muted = true;
                video.playbackRate = 16.0;
                if (isFinite(video.duration) && video.duration > 0) {
                    video.currentTime = video.duration - 0.05;
                }
            } catch (e) {}
            const skipBtn = document.querySelector(
                '.ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button, .ytp-ad-skip-button-text'
            );
            if (skipBtn) { try { skipBtn.click(); } catch (e) {} }
            return;
        }

        if (!isAd && adSaved) {
            const saved = adSaved;
            adSaved = null;
            if (video) {
                try {
                    if (video.playbackRate > 2) video.playbackRate = saved.rate || 1;
                    if (saved.muted === false && video.muted) video.muted = false;
                    if (typeof saved.volume === 'number' && Math.abs(video.volume - saved.volume) > 0.01) {
                        video.volume = saved.volume;
                    }
                } catch (e) {}
            }
        }
    }

    // ---------------------------------------------------------------
    // 4. Shorts feed — MutationObserver strips ads the moment they land
    // ---------------------------------------------------------------
    function nukeShortsAds(root) {
        const scope = root || document;
        scope.querySelectorAll('ytd-reel-video-renderer').forEach(el => {
            if (el.hasAttribute('is-ad') || el.querySelector('ytd-ad-slot-renderer, ytd-in-feed-ad-layout-renderer')) {
                el.remove();
            }
        });
    }

    const shortsObserver = new MutationObserver(muts => {
        for (const m of muts) {
            for (const n of m.addedNodes) {
                if (n.nodeType !== 1) continue;
                if (n.tagName === 'YTD-REEL-VIDEO-RENDERER') {
                    if (n.hasAttribute('is-ad') || n.querySelector('ytd-ad-slot-renderer')) n.remove();
                } else {
                    nukeShortsAds(n);
                }
            }
        }
    });

    function watchShorts() {
        const feed = document.querySelector('ytd-shorts, ytd-reel-video-renderer')?.closest('ytd-shorts') ||
                     document.querySelector('#shorts-container');
        if (feed && !feed.__yt_adsb_observed) {
            feed.__yt_adsb_observed = true;
            shortsObserver.observe(feed, { childList: true, subtree: true });
            nukeShortsAds(feed);
        }
    }

    let currentVid = null;
    let segments = [];

    function getVideoId() {
        const u = new URL(location.href);
        if (u.pathname.startsWith('/watch')) return u.searchParams.get('v');
        if (u.pathname.startsWith('/shorts/')) return u.pathname.split('/')[2];
        return null;
    }

    function fetchSegments(vid) {
        if (!CFG.sponsorBlock || !vid) return;
        const key = `sb_${vid}`;
        try {
            const cached = sessionStorage.getItem(key);
            if (cached) { segments = JSON.parse(cached); return; }
        } catch (e) {}

        const cats = encodeURIComponent(JSON.stringify(CFG.skipCategories));
        const api = `https://sponsor.ajay.app/api/skipSegments?videoID=${vid}&categories=${cats}`;
        const req = typeof GM_xmlhttpRequest === 'function'
            ? (cb) => GM_xmlhttpRequest({ method: 'GET', url: api, timeout: 8000,
                onload: r => cb(r.status === 200 ? r.responseText : null) })
            : (cb) => fetch(api).then(r => r.ok ? r.text() : null).then(cb).catch(() => cb(null));

        req(text => {
            if (!text) return;
            try {
                const data = JSON.parse(text);
                segments = data.map(x => x.segment);
                try { sessionStorage.setItem(key, JSON.stringify(segments)); } catch (e) {}
            } catch (e) {}
        });
    }

    function checkSegments() {
        if (!CFG.sponsorBlock || !segments.length) return;
        const v = document.querySelector('video.html5-main-video') || document.querySelector('video');
        if (!v || v.paused) return;
        const t = v.currentTime;
        for (const [start, end] of segments) {
            if (t >= start && t < end - 0.3) {
                try { v.currentTime = end; } catch (e) {}
                break;
            }
        }
    }

    function onNav() {
        const vid = getVideoId();
        if (vid && vid !== currentVid) {
            currentVid = vid;
            segments = [];
            fetchSegments(vid);
        }
        watchShorts();
    }

    injectStyles();
    setInterval(() => { handleAds(); checkSegments(); watchShorts(); }, 250);

    window.addEventListener('yt-navigate-finish', onNav);
    window.addEventListener('popstate', onNav);
    document.addEventListener('DOMContentLoaded', onNav);
    onNav();
})();