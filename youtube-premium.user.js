// ==UserScript==
// @name         YouTube Premium
// @namespace    https://github.com/Sang-gg
// @version      3.4.1
// @description  Giả lập YouTube Premium: logo, badge, title, tăng âm lượng, mini player, PiP (phím Q + nút), tốc độ phát. Nên kết hợp adblock.
// @author       Pan
// @match        *://*.youtube.com/*
// @icon         https://www.google.com/s2/favicons?domain=youtube.com
// @grant        none
// @run-at       document-start
// @noframes
// @updateURL    https://raw.githubusercontent.com/Sang-gg/youtube-script/main/youtube-premium.user.js
// @downloadURL  https://raw.githubusercontent.com/Sang-gg/youtube-script/main/youtube-premium.user.js
// ==/UserScript==

(() => {
    'use strict';

    const INSTANCE = Symbol.for('panx.youtube-premium');
    if (window[INSTANCE]) return;
    window[INSTANCE] = true;

    const CONFIG = {
        LOGO: true,
        BADGE: true,
        TITLE: 'YouTube Premium',
        VOLUME: {
            ENABLED: true,
            GAIN: 2.0
        },
        MINI_PLAYER: {
            ENABLED: true,
            WIDTH: 1016,
            HEIGHT: 571,
            SHOW_BELOW: 0.3,
            RESTORE_ABOVE: 0.4,
            MARGIN: 20,
            TOOLBAR_HEIGHT: 28
        },
        PIP: {
            ENABLED: true,
            KEY: 'q',
            METADATA_TIMEOUT_MS: 3000,
            TOAST_MS: 1800
        },
        SPEED: {
            ENABLED: true,
            STEP: 0.25,
            MIN_RATE: 0.25,
            MAX_RATE: 5,
            DEFAULT_RATE: 1,
            BTN_WIDTH: 48,
            ICON_SIZE: 28,
            MOUNT_TIMEOUT_MS: 10000
        },
        DOM_BATCH_MS: 100
    };

    const LOGO_PATHS = [["M14.4848 20C14.4848 20 23.5695 20 25.8229 19.4C27.0917 19.06 28.0459 18.08 28.3808 16.87C29 14.65 29 9.98 29 9.98C29 9.98 29 5.34 28.3808 3.14C28.0459 1.9 27.0917 0.94 25.8229 0.61C23.5695 0 14.4848 0 14.4848 0C14.4848 0 5.42037 0 3.17711 0.61C1.9286 0.94 0.954148 1.9 0.59888 3.14C0 5.34 0 9.98 0 9.98C0 9.98 0 14.65 0.59888 16.87C0.954148 18.08 1.9286 19.06 3.17711 19.4C5.42037 20 14.4848 20 14.4848 20Z","#FF0033"],["M19 10L11.5 5.75V14.25L19 10Z","white"],["M32.1819 2.10016V18.9002H34.7619V12.9102H35.4519C38.8019 12.9102 40.5619 11.1102 40.5619 7.57016V6.88016C40.5619 3.31016 39.0019 2.10016 35.7219 2.10016H32.1819ZM37.8619 7.63016C37.8619 10.0002 37.1419 11.0802 35.4019 11.0802H34.7619V3.95016H35.4519C37.4219 3.95016 37.8619 4.76016 37.8619 7.13016V7.63016Z","currentColor"],["M41.982 18.9002H44.532V10.0902C44.952 9.37016 45.992 9.05016 47.302 9.32016L47.462 6.33016C47.292 6.31016 47.142 6.29016 47.002 6.29016C45.802 6.29016 44.832 7.20016 44.342 8.86016H44.162L43.952 6.54016H41.982V18.9002Z","currentColor"],["M55.7461 11.5002C55.7461 8.52016 55.4461 6.31016 52.0161 6.31016C48.7861 6.31016 48.0661 8.46016 48.0661 11.6202V13.7902C48.0661 16.8702 48.7261 19.1102 51.9361 19.1102C54.4761 19.1102 55.7861 17.8402 55.6361 15.3802L53.3861 15.2602C53.3561 16.7802 53.0061 17.4002 51.9961 17.4002C50.7261 17.4002 50.6661 16.1902 50.6661 14.3902V13.5502H55.7461V11.5002ZM51.9561 7.97016C53.1761 7.97016 53.2661 9.12016 53.2661 11.0702V12.0802H50.6661V11.0702C50.6661 9.14016 50.7461 7.97016 51.9561 7.97016Z","currentColor"],["M60.1945 18.9002V8.92016C60.5745 8.39016 61.1945 8.07016 61.7945 8.07016C62.5645 8.07016 62.8445 8.61016 62.8445 9.69016V18.9002H65.5045L65.4845 8.93016C65.8545 8.37016 66.4845 8.04016 67.1045 8.04016C67.7745 8.04016 68.1445 8.61016 68.1445 9.69016V18.9002H70.8045V9.49016C70.8045 7.28016 70.0145 6.27016 68.3445 6.27016C67.1845 6.27016 66.1945 6.69016 65.2845 7.67016C64.9045 6.76016 64.1545 6.27016 63.0845 6.27016C61.8745 6.27016 60.7345 6.79016 59.9345 7.76016H59.7845L59.5945 6.54016H57.5445V18.9002H60.1945Z","currentColor"],["M74.0858 4.97016C74.9858 4.97016 75.4058 4.67016 75.4058 3.43016C75.4058 2.27016 74.9558 1.91016 74.0858 1.91016C73.2058 1.91016 72.7758 2.23016 72.7758 3.43016C72.7758 4.67016 73.1858 4.97016 74.0858 4.97016ZM72.8658 18.9002H75.3958V6.54016H72.8658V18.9002Z","currentColor"],["M79.9516 19.0902C81.4116 19.0902 82.3216 18.4802 83.0716 17.3802H83.1816L83.2916 18.9002H85.2816V6.54016H82.6416V16.4702C82.3616 16.9602 81.7116 17.3202 81.1016 17.3202C80.3316 17.3202 80.0916 16.7102 80.0916 15.6902V6.54016H77.4616V15.8102C77.4616 17.8202 78.0416 19.0902 79.9516 19.0902Z","currentColor"],["M90.0031 18.9002V8.92016C90.3831 8.39016 91.0031 8.07016 91.6031 8.07016C92.3731 8.07016 92.6531 8.61016 92.6531 9.69016V18.9002H95.3131L95.2931 8.93016C95.6631 8.37016 96.2931 8.04016 96.9131 8.04016C97.5831 8.04016 97.9531 8.61016 97.9531 9.69016V18.9002H100.613V9.49016C100.613 7.28016 99.8231 6.27016 98.1531 6.27016C96.9931 6.27016 96.0031 6.69016 95.0931 7.67016C94.7131 6.76016 93.9631 6.27016 92.8931 6.27016C91.6831 6.27016 90.5431 6.79016 89.7431 7.76016H89.5931L89.4031 6.54016H87.3531V18.9002H90.0031Z","currentColor"]];
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const HEADER_SELECTOR = 'ytd-logo, #avatar-btn';
    const MEDIA_SELECTOR = '#movie_player, video';
    let lifetime = new AbortController();
    const sessionLifetime = new AbortController();
    const listen = (target, type, fn, options = {}) =>
        target.addEventListener(type, fn, { ...options, signal: lifetime.signal });
    const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));
    const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const titlePrefix = new RegExp(`^${escapeRegExp(CONFIG.TITLE)}(?:\\s*-\\s*|$)`);

    let bodyObserver, titleObserver, style, batchTimer = 0, stopped = true;
    let enabled = false, sessionObserver, sessionTimer = 0;
    let headerDirty = false, mediaDirty = false;
    let lastNativeTitle = document.title, lastWrittenTitle = '';
    const modifiedLogos = new Map();
    const badges = new Set();

    function signedIn() {
        return window.ytcfg?.get?.('LOGGED_IN') === true
            && Boolean(document.querySelector('ytd-masthead #avatar-btn'));
    }

    function syncSession() {
        if (!document.body || sessionLifetime.signal.aborted) return;
        if (signedIn()) {
            if (enabled) return;
            enabled = true;
            stopped = false;
            lifetime = new AbortController();
            lastNativeTitle = document.title;
            lastWrittenTitle = '';
            initialize();
        } else if (enabled) {
            destroy();
        }
    }

    function scheduleSession() {
        if (sessionTimer || sessionLifetime.signal.aborted) return;
        sessionTimer = setTimeout(() => {
            sessionTimer = 0;
            syncSession();
        }, CONFIG.DOM_BATCH_MS);
    }

    function updateTitle() {
        if (!CONFIG.TITLE || stopped || !signedIn() || document.title === lastWrittenTitle) return;
        const current = document.title.trim();
        lastNativeTitle = current;
        const name = current.replace(titlePrefix, '').replace(/\s*-\s*YouTube$/i, '').trim();
        const title = !name || /^YouTube$/i.test(name)
            ? CONFIG.TITLE : `${CONFIG.TITLE} - ${name}`;
        lastWrittenTitle = title;
        if (document.title !== title) document.title = title;
    }

    function updateHeader() {
        if (stopped || !signedIn()) return;
        for (const svg of modifiedLogos.keys()) {
            if (!svg.isConnected) modifiedLogos.delete(svg);
        }
        for (const badge of badges) {
            if (!badge.isConnected) badges.delete(badge);
        }
        if (CONFIG.LOGO) {
            for (const svg of document.querySelectorAll('ytd-logo svg')) {
                if (svg.firstElementChild?.hasAttribute('data-ypp-logo')) continue;
                modifiedLogos.set(svg, {
                    children: [...svg.childNodes],
                    width: svg.getAttribute('width'),
                    viewBox: svg.getAttribute('viewBox'),
                    logo: svg.closest('ytd-logo'),
                    wasRed: svg.closest('ytd-logo').hasAttribute('is-red-logo')
                });
                const group = document.createElementNS(SVG_NS, 'g');
                group.setAttribute('data-ypp-logo', '');
                for (const [d, fill] of LOGO_PATHS) {
                    const path = document.createElementNS(SVG_NS, 'path');
                    path.setAttribute('d', d);
                    path.setAttribute('fill', fill);
                    group.append(path);
                }
                svg.setAttribute('width', '101');
                svg.setAttribute('viewBox', '0 0 101 20');
                svg.closest('ytd-logo').setAttribute('is-red-logo', '');
                svg.replaceChildren(group);
            }
        }
        if (CONFIG.BADGE) {
            const avatar = document.querySelector('#avatar-btn');
            if (avatar && !avatar.querySelector('.ypp-badge')) {
                if (getComputedStyle(avatar).position === 'static') {
                    avatar.classList.add('ypp-avatar');
                }
                const badge = document.createElement('span');
                badge.className = 'ypp-badge';
                badge.textContent = '👑';
                badge.title = 'YouTube Premium — giao diện tùy chỉnh';
                badge.setAttribute('aria-hidden', 'true');
                badges.add(badge);
                avatar.append(badge);
            }
        }
    }

    const audio = {
        context: null,
        records: new WeakMap(),
        connected: new Set(),
        failed: new WeakSet(),
        unlocking: false,

        canProcess(video) {
            if (!video.currentSrc || video.readyState < 1) return false;
            try {
                const url = new URL(video.currentSrc, location.href);
                return url.origin === location.origin || Boolean(video.crossOrigin);
            } catch {
                return false;
            }
        },

        async unlock(event) {
            if (!CONFIG.VOLUME.ENABLED || !event.isTrusted || this.unlocking || stopped || !signedIn()
                || this.context?.state === 'running') return;
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            this.unlocking = true;
            try {
                this.context ||= new AudioContextClass();
                if (this.context.state !== 'running') await this.context.resume();
                if (!stopped) this.scan();
            } catch (error) {
                console.warn('[YouTube Premium] Không thể bật tăng âm lượng:', error);
            } finally {
                this.unlocking = false;
            }
        },

        boost(video) {
            if (stopped || !signedIn() || !CONFIG.VOLUME.ENABLED || this.context?.state !== 'running') return;
            if (this.failed.has(video) || !video.isConnected || !this.canProcess(video)) return;
            let record = this.records.get(video);
            if (record) {
                if (!this.connected.has(video)) {
                    record.source.disconnect();
                    if (record.gain && record.compressor) {
                        record.gain.connect(record.compressor);
                        record.compressor.connect(this.context.destination);
                        record.source.connect(record.gain);
                    } else {
                        record.source.connect(this.context.destination);
                    }
                    this.connected.add(video);
                }
                return;
            }
            let gain, compressor, source;
            try {
                gain = this.context.createGain();
                const requestedGain = Number(CONFIG.VOLUME.GAIN);
                gain.gain.value = clamp(Number.isFinite(requestedGain) ? requestedGain : 1, 0, 10);

                compressor = this.context.createDynamicsCompressor();
                compressor.threshold.value = -3;
                compressor.knee.value = 6;
                compressor.ratio.value = 12;
                compressor.attack.value = 0.003;
                compressor.release.value = 0.15;

                gain.connect(compressor);
                compressor.connect(this.context.destination);

                source = this.context.createMediaElementSource(video);
                record = { source, gain, compressor };
                this.records.set(video, record);
                source.connect(gain);
                this.connected.add(video);
            } catch (error) {
                gain?.disconnect();
                compressor?.disconnect();
                if (source) {
                    source.disconnect();
                    source.connect(this.context.destination);
                    this.records.set(video, { source, gain: null, compressor: null });
                    this.connected.add(video);
                } else {
                    this.failed.add(video);
                }
                console.warn('[YouTube Premium] Bỏ qua tăng âm lượng cho video:', error);
            }
        },

        scan() {
            for (const video of this.connected) {
                if (!video.isConnected) {
                    const record = this.records.get(video);
                    record.source.disconnect();
                    record.gain?.disconnect();
                    record.compressor?.disconnect();
                    this.connected.delete(video);
                }
            }
            if (this.context?.state !== 'running') return;
            for (const video of document.querySelectorAll('video')) this.boost(video);
        },

        destroy() {
            for (const video of this.connected) {
                const { source, gain, compressor } = this.records.get(video);
                source.disconnect();
                gain?.disconnect();
                compressor?.disconnect();
                source.connect(this.context.destination);
            }
            this.connected.clear();
            if (this.context && this.context.state !== 'closed') {
                this.context.close().catch(() => {});
            }
            this.context = null;
            this.records = new WeakMap();
            this.failed = new WeakSet();
        }
    };

    const mini = {
        player: null,
        anchor: null,
        placeholder: null,
        toolbar: null,
        grip: null,
        observer: null,
        stateObserver: null,
        active: false,
        suspended: false,
        visibleRatio: 1,
        route: '',
        dismissed: false,
        drag: null,
        frame: 0,
        position: { x: CONFIG.MINI_PLAYER.MARGIN, y: CONFIG.MINI_PLAYER.MARGIN },
        size: { width: 0, height: 0 },
        savedVars: [],
        layers: [],
        portaled: false,

        openTopLayer(element) {
            if (typeof element.showPopover !== 'function'
                || typeof element.hidePopover !== 'function') return null;
            const original = element.getAttribute('popover');
            try {
                if (element.matches(':popover-open')) return null;
                element.setAttribute('popover', 'manual');
                element.showPopover();
                if (!element.matches(':popover-open')) throw new Error('Popover was not opened');
                return { element, original };
            } catch {
                if (original === null) element.removeAttribute('popover');
                else element.setAttribute('popover', original);
                return null;
            }
        },

        closeTopLayer({ element, original }) {
            try {
                if (element.matches(':popover-open')) element.hidePopover();
            } catch {
                // YouTube có thể đã gỡ phần tử khi điều hướng.
            }
            if (original === null) element.removeAttribute('popover');
            else element.setAttribute('popover', original);
        },

        ensureToolbar() {
            if (this.toolbar) return;
            const toolbar = document.createElement('div');
            toolbar.className = 'ypp-toolbar';
            toolbar.hidden = true;
            const grip = document.createElement('button');
            grip.type = 'button';
            grip.className = 'ypp-grip';
            grip.textContent = '⋮⋮  Mini player';
            grip.setAttribute('aria-label', 'Kéo mini player; dùng phím mũi tên để di chuyển');
            const close = document.createElement('button');
            close.type = 'button';
            close.className = 'ypp-close';
            close.textContent = '✕';
            close.setAttribute('aria-label', 'Đóng mini player');
            toolbar.append(grip, close);
            document.body.append(toolbar);
            this.toolbar = toolbar;
            this.grip = grip;
            listen(close, 'click', () => {
                this.dismissed = true;
                this.disable();
            });
            listen(grip, 'pointerdown', event => {
                if (!this.active || event.button !== 0) return;
                event.preventDefault();
                this.drag = {
                    id: event.pointerId,
                    x: event.clientX - this.position.x,
                    y: event.clientY - this.position.y
                };
                grip.setPointerCapture(event.pointerId);
            });
            listen(grip, 'pointermove', event => {
                if (!this.drag || event.pointerId !== this.drag.id) return;
                this.move(event.clientX - this.drag.x, event.clientY - this.drag.y);
            });
            const endDrag = () => { this.drag = null; };
            listen(grip, 'pointerup', endDrag);
            listen(grip, 'pointercancel', endDrag);
            listen(grip, 'lostpointercapture', endDrag);
            listen(grip, 'keydown', event => {
                const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0],
                    ArrowUp: [0, -1], ArrowDown: [0, 1] };
                const direction = directions[event.key];
                if (!this.active || !direction) return;
                event.preventDefault();
                const step = event.shiftKey ? 40 : 10;
                this.move(this.position.x + direction[0] * step,
                    this.position.y + direction[1] * step);
            });
        },

        bind() {
            const route = location.pathname === '/watch'
                ? new URLSearchParams(location.search).get('v') || '/watch' : '';
            if (route !== this.route) {
                this.reset();
                this.route = route;
                this.dismissed = false;
            }
            const player = CONFIG.MINI_PLAYER.ENABLED && route
                ? document.querySelector('#movie_player') : null;
            if (player === this.player && this.anchor?.isConnected) return;
            this.reset();
            if (!player?.isConnected || !player.parentElement) return;
            this.player = player;
            this.anchor = player.parentElement;
            this.visibleRatio = 1;
            this.ensureToolbar();
            this.stateObserver = new MutationObserver(() => this.evaluate());
            this.stateObserver.observe(player, { attributes: true, attributeFilter: ['class'] });
            if (window.IntersectionObserver) {
                this.observer = new IntersectionObserver(entries => {
                    const entry = entries[entries.length - 1];
                    if (entry.target !== this.anchor || stopped) return;
                    this.visibleRatio = entry.intersectionRatio;
                    this.evaluate();
                }, { threshold: [0, CONFIG.MINI_PLAYER.SHOW_BELOW,
                    CONFIG.MINI_PLAYER.RESTORE_ABOVE, 1] });
                this.observer.observe(this.anchor);
            } else {
                this.measureVisibility();
            }
        },

        measureVisibility() {
            if (!this.anchor) return;
            const rect = this.anchor.getBoundingClientRect();
            const height = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
            this.visibleRatio = rect.height > 0 ? height / rect.height : 1;
            this.evaluate();
        },

        evaluate() {
            if (!this.player || stopped) return;
            const video = this.player.querySelector('video');
            const nativeMini = this.player.classList.contains('ytp-player-minimized');
            const blocked = this.suspended || !signedIn() || location.pathname !== '/watch'
                || !this.player.isConnected || !this.anchor?.isConnected
                || !video || document.fullscreenElement || document.pictureInPictureElement
                || this.player.classList.contains('ytp-fullscreen') || nativeMini;
            if (blocked) {
                this.disable();
                return;
            }
            if (this.visibleRatio >= CONFIG.MINI_PLAYER.RESTORE_ABOVE) {
                this.dismissed = false;
                this.disable();
            } else if (this.visibleRatio < CONFIG.MINI_PLAYER.SHOW_BELOW && !this.dismissed) {
                this.enable();
            }
        },

        enable() {
            if (this.active) return;
            const rect = this.player.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const placeholder = document.createElement('div');
            placeholder.className = 'ypp-placeholder';
            placeholder.setAttribute('aria-hidden', 'true');
            placeholder.style.aspectRatio = `${rect.width} / ${rect.height}`;
            this.player.before(placeholder);
            this.placeholder = placeholder;
            this.savedVars = ['--ypp-x', '--ypp-y', '--ypp-width', '--ypp-height'].map(name =>
                [name, this.player.style.getPropertyValue(name),
                    this.player.style.getPropertyPriority(name)]);
            this.active = true;
            this.player.classList.add('ypp-floating');
            this.toolbar.hidden = false;
            this.resize();
            const playerLayer = this.openTopLayer(this.player);
            if (playerLayer) {
                this.layers.push(playerLayer);
                const toolbarLayer = this.openTopLayer(this.toolbar);
                if (toolbarLayer) this.layers.push(toolbarLayer);
            } else {
                this.portaled = true;
                if (typeof document.body.moveBefore === 'function') {
                    document.body.moveBefore(this.player, null);
                } else {
                    const video = this.player.querySelector('video');
                    const wasPlaying = video && !video.paused && !video.ended;
                    document.body.append(this.player);
                    if (wasPlaying && video.paused) video.play().catch(() => {});
                }
            }
        },

        disable() {
            const pointerId = this.drag?.id;
            this.drag = null;
            if (!this.active) return;
            if (pointerId !== undefined && this.grip.hasPointerCapture(pointerId)) {
                this.grip.releasePointerCapture(pointerId);
            }
            this.active = false;
            for (const layer of this.layers.reverse()) this.closeTopLayer(layer);
            this.layers = [];
            if (this.portaled) {
                if (this.placeholder?.parentElement) this.placeholder.before(this.player);
                else if (this.anchor) this.anchor.append(this.player);
                this.portaled = false;
            }
            this.player?.classList.remove('ypp-floating');
            for (const [name, value, priority] of this.savedVars) {
                if (value) this.player.style.setProperty(name, value, priority);
                else this.player.style.removeProperty(name);
            }
            this.savedVars = [];
            this.placeholder?.remove();
            this.placeholder = null;
            if (this.toolbar) this.toolbar.hidden = true;
        },

        reset() {
            this.disable();
            this.observer?.disconnect();
            this.stateObserver?.disconnect();
            this.observer = null;
            this.stateObserver = null;
            this.player = this.anchor = null;
        },

        viewport() {
            const viewport = window.visualViewport;
            return {
                left: viewport?.offsetLeft || 0,
                top: viewport?.offsetTop || 0,
                width: viewport?.width || innerWidth,
                height: viewport?.height || innerHeight
            };
        },

        resize() {
            if (!this.active) return;
            const config = CONFIG.MINI_PLAYER;
            const ratio = config.WIDTH / config.HEIGHT;
            const viewport = this.viewport();
            const preferredWidth = Math.max(320, viewport.width * 0.35);
            const width = Math.max(1, Math.min(config.WIDTH, preferredWidth,
                viewport.width - 2 * config.MARGIN,
                (viewport.height - 2 * config.MARGIN - config.TOOLBAR_HEIGHT) * ratio));
            this.size = { width, height: width / ratio };
            this.move(this.position.x, this.position.y);
        },

        move(x, y) {
            if (!this.active) return;
            const height = this.size.height + CONFIG.MINI_PLAYER.TOOLBAR_HEIGHT;
            const viewport = this.viewport();
            this.position = {
                x: clamp(x, viewport.left, viewport.left + viewport.width - this.size.width),
                y: clamp(y, viewport.top, viewport.top + viewport.height - height)
            };
            this.player.style.setProperty('--ypp-x', `${this.position.x}px`);
            this.player.style.setProperty('--ypp-y',
                `${this.position.y + CONFIG.MINI_PLAYER.TOOLBAR_HEIGHT}px`);
            this.player.style.setProperty('--ypp-width', `${this.size.width}px`);
            this.player.style.setProperty('--ypp-height', `${this.size.height}px`);
            Object.assign(this.toolbar.style, {
                left: `${this.position.x}px`, top: `${this.position.y}px`,
                width: `${this.size.width}px`, height: `${CONFIG.MINI_PLAYER.TOOLBAR_HEIGHT}px`
            });
        },

        requestUpdate() {
            if (this.frame || stopped) return;
            this.frame = requestAnimationFrame(() => {
                this.frame = 0;
                if (!window.IntersectionObserver) this.measureVisibility();
                this.resize();
                this.evaluate();
            });
        }
    };

    // ---------- Picture-in-Picture ----------
    const pip = {
        hooked: new WeakMap(),
        toastTimer: 0,

        visibleArea(video) {
            const rect = video.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return 0;
            const w = Math.max(0, Math.min(rect.right, innerWidth) - Math.max(rect.left, 0));
            const h = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
            return w * h;
        },

        isAudible(video) { return !video.muted && video.volume > 0; },

        findActiveVideo() {
            const videos = [...document.querySelectorAll('video')];
            const playing = videos
                .filter(v => !v.paused && !v.ended && v.readyState >= 1)
                .sort((a, b) => this.isAudible(b) - this.isAudible(a)
                    || this.visibleArea(b) - this.visibleArea(a));
            if (playing[0]) return playing[0];
            return videos
                .filter(v => v.readyState >= 1 && this.visibleArea(v) > 0)
                .sort((a, b) => this.visibleArea(b) - this.visibleArea(a))[0] ?? null;
        },

        hookPause(video) {
            if (this.hooked.has(video)) return;
            const original = video.pause;
            this.hooked.set(video, Object.getOwnPropertyDescriptor(video, 'pause') ?? null);
            const self = this;
            video.pause = function (...args) {
                // Chỉ chặn auto-pause khi KHÔNG ở trong PiP.
                // Trong PiP, để native controls toàn quyền (fix nút pause bị liệt).
                if (document.pictureInPictureElement !== this
                    && (document.hidden || self.visibleArea(this) === 0)) return;
                return original.apply(this, args);
            };
        },

        unhookPause(video) {
            if (!this.hooked.has(video)) return;
            const own = this.hooked.get(video);
            this.hooked.delete(video);
            if (own) Object.defineProperty(video, 'pause', own);
            else delete video.pause;
        },

        waitMetadata(video) {
            if (video.readyState >= 1) return Promise.resolve();
            return new Promise(resolve => {
                const finish = () => {
                    clearTimeout(timer);
                    video.removeEventListener('loadedmetadata', finish);
                    resolve();
                };
                const timer = setTimeout(finish, CONFIG.PIP.METADATA_TIMEOUT_MS);
                video.addEventListener('loadedmetadata', finish, { once: true });
            });
        },

        toast(message) {
            let el = document.getElementById('__ypp-pip-toast');
            if (!el) {
                el = document.createElement('div');
                el.id = '__ypp-pip-toast';
                el.setAttribute('role', 'status');
                el.style.cssText =
                    'position:fixed;bottom:24px;right:24px;background:rgba(0,0,0,.85);'
                    + 'color:#fff;padding:10px 14px;border-radius:8px;'
                    + 'font:13px system-ui;z-index:2147483647;pointer-events:none;'
                    + 'opacity:0;transition:opacity .2s;';
                document.body.append(el);
            }
            el.textContent = message;
            el.style.opacity = '1';
            clearTimeout(this.toastTimer);
            this.toastTimer = setTimeout(() => {
                el.style.opacity = '0';
            }, CONFIG.PIP.TOAST_MS);
        },

        async toggle() {
            if (!CONFIG.PIP.ENABLED) return;
            try {
                if (!document.pictureInPictureEnabled) {
                    this.toast('Trình duyệt không hỗ trợ PiP');
                    return;
                }
                if (document.pictureInPictureElement) {
                    await document.exitPictureInPicture();
                    return;
                }
                // Mini player và PiP là hai cửa sổ nổi — chỉ giữ một.
                if (mini.active) mini.disable();
                const video = this.findActiveVideo();
                if (!video) { this.toast('Không tìm thấy video'); return; }
                if (typeof video.requestPictureInPicture !== 'function') {
                    this.toast('Trình duyệt không hỗ trợ PiP');
                    return;
                }
                await this.waitMetadata(video);
                if (video.disablePictureInPicture) video.disablePictureInPicture = false;
                if (video.paused) await video.play().catch(() => {});
                await video.requestPictureInPicture();
            } catch (error) {
                console.warn('[YouTube Premium] PiP thất bại:', error);
                this.toast('PiP thất bại: ' + (error.name || 'lỗi'));
            }
        },

        bind() {
            if (!CONFIG.PIP.ENABLED) return;
            listen(document, 'enterpictureinpicture',
                event => this.hookPause(event.target), { capture: true });
            listen(document, 'leavepictureinpicture',
                event => this.unhookPause(event.target), { capture: true });
            listen(document, 'keydown', event => {
                if (event.key?.toLowerCase() !== CONFIG.PIP.KEY) return;
                if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
                const active = document.activeElement;
                if (active && (/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)
                    || active.isContentEditable
                    || active.closest?.('[role="textbox"]'))) return;
                event.preventDefault();
                event.stopPropagation();
                if (event.repeat) return;
                this.toggle();
            }, { capture: true });
        },

        exit() {
            if (document.pictureInPictureElement) {
                document.exitPictureInPicture().catch(() => {});
            }
        },

        destroy() {
            for (const video of [...document.querySelectorAll('video')]) this.unhookPause(video);
            document.getElementById('__ypp-pip-toast')?.remove();
            clearTimeout(this.toastTimer);
        }
    };

    // ---------- Playback Speed Controls + PiP button ----------
    const SPEED_PATH = 'M473.5-303.5Q517-305 537-336l216-339-335 219q-30 20-32 64t21 67q23 23 66.5 21.5ZM478-799q57 0 119 18.5T716-717l-52 37q-45-30-96.5-44.5T477.98-739q-140.47 0-239.23 100.22Q140-538.57 140-396.02 140-351 152.5-305q12.5 46 35.5 85h579q22-36 35-84t13-94q0-42-12.5-90.5T758-578l39-52q38 56 57 112.5T875-404q2 60-12 113t-41 98q-12 23-25.5 28t-33.5 5H192q-17 0-33.5-8.5T134-193q-26-48-40-97.5T80-396q0-83 31.5-156.5t85.5-128Q251-735 323.68-767T478-799Zm-9 331Z';
    const SPEED_ICONS = {
        slower: { viewBox: '0 -960 960 960', filled: true,
            shapes: [['path', { d: SPEED_PATH, transform: 'matrix(-1 0 0 1 960 0)' }]] },
        reset: { viewBox: '0 0 24 24', filled: false, strokeWidth: 1.5,
            shapes: [
                ['path', { d: 'M12 4l0 5' }],
                ['path', { d: 'M12 15l0 5' }],
                ['path', { d: 'M6 11a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -2' }]
            ] },
        faster: { viewBox: '0 -960 960 960', filled: true,
            shapes: [['path', { d: SPEED_PATH }]] },
        pip: { viewBox: '0 -960 960 960', filled: true,
            shapes: [['path', { d: 'M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-480H160v480Zm360-120h200v-160H520v160Z' }]] }
    };

    const speed = {
        box: null,
        observer: null,
        observerTimer: 0,
        userRate: null,
        videoKey: null,
        toastEl: null,
        toastTimer: 0,

        getVideoKey() {
            if (location.pathname === '/watch') {
                const v = new URLSearchParams(location.search).get('v');
                return v ? `watch:${v}` : location.pathname + location.search;
            }
            return location.pathname;
        },

        checkVideoChange() {
            const nextKey = this.getVideoKey();
            if (nextKey === this.videoKey) return;
            const hadCustomRate = this.userRate !== null;
            this.videoKey = nextKey;
            this.userRate = null;
            if (hadCustomRate) {
                const video = this.getVideo();
                if (video && video.playbackRate !== CONFIG.SPEED.DEFAULT_RATE) {
                    video.playbackRate = CONFIG.SPEED.DEFAULT_RATE;
                }
            }
        },

        getVideo() {
            return document.querySelector('#movie_player video.html5-main-video')
                || document.querySelector('#movie_player video');
        },

        createSvg(icon) {
            const svg = document.createElementNS(SVG_NS, 'svg');
            svg.setAttribute('viewBox', icon.viewBox);
            svg.setAttribute('width', CONFIG.SPEED.ICON_SIZE);
            svg.setAttribute('height', CONFIG.SPEED.ICON_SIZE);
            if (icon.filled) svg.setAttribute('fill', 'currentColor');
            else {
                svg.setAttribute('fill', 'none');
                svg.setAttribute('stroke', 'currentColor');
                svg.setAttribute('stroke-width', icon.strokeWidth || 2);
                svg.setAttribute('stroke-linecap', 'round');
                svg.setAttribute('stroke-linejoin', 'round');
            }
            for (const [tag, attrs] of icon.shapes) {
                const node = document.createElementNS(SVG_NS, tag);
                for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
                svg.appendChild(node);
            }
            svg.style.pointerEvents = 'none';
            return svg;
        },

        formatRate(r) {
            return String(Math.round(r * 100) / 100).replace(/\.?0+$/, '') + 'x';
        },

        clampRate(r) {
            return Math.min(CONFIG.SPEED.MAX_RATE,
                Math.max(CONFIG.SPEED.MIN_RATE, Math.round(r * 100) / 100));
        },

        showToast(text) {
            const player = document.getElementById('movie_player');
            if (!player) return;
            if (!this.toastEl) {
                this.toastEl = document.createElement('div');
                this.toastEl.className = 'ypp-speed-toast';
                this.toastEl.setAttribute('style',
                    'position:absolute;top:12%;left:50%;transform:translateX(-50%);z-index:60;' +
                    'padding:8px 16px;border-radius:8px;background:rgba(0,0,0,.7);color:#fff;' +
                    'font:500 20px/1.2 Roboto,Arial,sans-serif;pointer-events:none;' +
                    'opacity:0;transition:opacity .15s;');
            }
            if (this.toastEl.parentElement !== player) player.appendChild(this.toastEl);
            this.toastEl.textContent = text;
            this.toastEl.style.opacity = '1';
            clearTimeout(this.toastTimer);
            this.toastTimer = setTimeout(() => { this.toastEl.style.opacity = '0'; }, 900);
        },

        setRate(rate) {
            const video = this.getVideo();
            if (!video) return;
            const next = this.clampRate(rate);
            video.playbackRate = next;
            this.userRate = next;
            this.showToast(this.formatRate(next));
        },

        changeRate(delta) {
            const video = this.getVideo();
            if (!video) return;
            this.setRate(video.playbackRate + delta);
        },

        createButton(iconKey, title, onClick) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ytp-button ypp-speed-btn';
            btn.title = title;
            btn.setAttribute('aria-label', title);
            btn.setAttribute('style',
                'display:inline-flex;align-items:center;justify-content:center;' +
                'width:' + CONFIG.SPEED.BTN_WIDTH + 'px;height:100%;padding:0;border:0;' +
                'background:transparent;color:#fff;cursor:pointer;');
            btn.appendChild(this.createSvg(SPEED_ICONS[iconKey]));
            btn.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                onClick();
            });
            return btn;
        },

        createBox() {
            const el = document.createElement('span');
            el.id = 'ypp-speed-box';
            el.setAttribute('style',
                'display:inline-flex;align-items:center;height:100%;vertical-align:top;');
            const step = CONFIG.SPEED.STEP;
            el.appendChild(this.createButton('slower', `Chậm hơn (-${step}x)`,
                () => this.changeRate(-step)));
            el.appendChild(this.createButton('reset',
                `Về tốc độ chuẩn (${this.formatRate(CONFIG.SPEED.DEFAULT_RATE)})`,
                () => this.setRate(CONFIG.SPEED.DEFAULT_RATE)));
            el.appendChild(this.createButton('faster', `Nhanh hơn (+${step}x)`,
                () => this.changeRate(step)));
            if (CONFIG.PIP.ENABLED) {
                el.appendChild(this.createButton('pip',
                    `Picture-in-Picture (phím ${CONFIG.PIP.KEY.toUpperCase()})`,
                    () => pip.toggle()));
            }
            return el;
        },

        mount() {
            const controls = document.querySelector('#movie_player .ytp-right-controls');
            if (!controls) return false;
            try {
                if (!this.box) this.box = this.createBox();
                if (this.box.parentElement !== controls) controls.prepend(this.box);
            } catch (err) {
                console.warn('[YouTube Premium] không gắn được nút tốc độ:', err);
                return false;
            }
            return true;
        },

        stopWaiting() {
            if (this.observer) { this.observer.disconnect(); this.observer = null; }
            clearTimeout(this.observerTimer);
            this.observerTimer = 0;
        },

        waitForControls() {
            if (this.mount()) { this.stopWaiting(); return; }
            if (this.observer) return;
            let pending = false;
            const tick = () => {
                if (pending) return;
                pending = true;
                requestAnimationFrame(() => {
                    pending = false;
                    if (this.observer && this.mount()) this.stopWaiting();
                });
            };
            this.observer = new MutationObserver(tick);
            this.observer.observe(document.body || document.documentElement,
                { childList: true, subtree: true });
            this.observerTimer = setTimeout(() => this.stopWaiting(),
                CONFIG.SPEED.MOUNT_TIMEOUT_MS);
        },

        sync() {
            if (stopped || !CONFIG.SPEED.ENABLED) return;
            this.checkVideoChange();
            if (location.pathname === '/watch') this.waitForControls();
            else this.stopWaiting();
        },

        bind() {
            if (!CONFIG.SPEED.ENABLED) return;
            listen(window, 'yt-navigate-finish', () => this.sync());
            listen(window, 'yt-page-data-updated', () => this.sync());
            listen(window, 'popstate', () => this.sync());
            const reapply = e => {
                const v = e.target;
                if (!v || v.tagName !== 'VIDEO' || !v.closest('#movie_player')) return;
                this.checkVideoChange();
                if (this.userRate == null) return;
                if (v.playbackRate !== this.userRate) v.playbackRate = this.userRate;
            };
            listen(document, 'loadedmetadata', reapply, { capture: true });
            listen(document, 'playing', reapply, { capture: true });
            this.sync();
        },

        destroy() {
            this.stopWaiting();
            clearTimeout(this.toastTimer);
            this.toastEl?.remove();
            this.toastEl = null;
            this.box?.remove();
            this.box = null;
            this.userRate = null;
            this.videoKey = null;
        }
    };

    function schedule(header = true, media = true) {
        if (stopped) return;
        headerDirty ||= header;
        mediaDirty ||= media;
        if (batchTimer) return;
        batchTimer = setTimeout(() => {
            batchTimer = 0;
            syncSession();
            if (stopped) return;
            const updateBranding = headerDirty, updateMedia = mediaDirty;
            headerDirty = mediaDirty = false;
            if (updateBranding) updateHeader();
            if (updateMedia) { audio.scan(); mini.bind(); mini.evaluate(); speed.sync(); }
        }, CONFIG.DOM_BATCH_MS);
    }

    function matchesSubtree(node, selector) {
        return node.nodeType === 1 && (node.matches(selector) || Boolean(node.querySelector(selector)));
    }

    function onMutations(records) {
        let header = false;
        let media = Boolean(mini.player && (!mini.player.isConnected || !mini.anchor?.isConnected));
        for (const record of records) {
            if (!header && record.target.nodeType === 1) {
                header = Boolean(record.target.closest(HEADER_SELECTOR));
            }
            for (const nodes of [record.addedNodes, record.removedNodes]) {
                for (const node of nodes) {
                    if (!header) header = matchesSubtree(node, HEADER_SELECTOR);
                    if (!media) media = matchesSubtree(node, MEDIA_SELECTOR);
                    if (header && media) break;
                }
                if (header && media) break;
            }
            if (header && media) break;
        }
        if (header || media) schedule(header, media);
    }

    function destroy() {
        if (stopped) return;
        stopped = true;
        enabled = false;
        lifetime.abort();
        clearTimeout(batchTimer);
        cancelAnimationFrame(mini.frame);
        bodyObserver?.disconnect();
        titleObserver?.disconnect();
        mini.reset();
        mini.toolbar?.remove();
        mini.toolbar = mini.grip = null;
        pip.destroy();
        audio.destroy();
        speed.destroy();
        for (const badge of badges) {
            badge.parentElement?.classList.remove('ypp-avatar');
            badge.remove();
        }
        for (const [svg, original] of modifiedLogos) {
            if (!svg.isConnected || !svg.firstElementChild?.hasAttribute('data-ypp-logo')) continue;
            svg.replaceChildren(...original.children);
            for (const name of ['width', 'viewBox']) {
                if (original[name] === null) svg.removeAttribute(name);
                else svg.setAttribute(name, original[name]);
            }
            if (!original.wasRed) original.logo.removeAttribute('is-red-logo');
        }
        if (document.title === lastWrittenTitle) document.title = lastNativeTitle;
        style?.remove();
        style = null;
        modifiedLogos.clear();
        badges.clear();
        batchTimer = 0;
        mini.frame = 0;
        mini.suspended = false;
        mini.route = '';
        mini.dismissed = false;
        headerDirty = mediaDirty = false;
    }

    function initialize() {
        if (stopped || !document.body) return;
        style = document.createElement('style');
        style.textContent = `
            .ypp-avatar { position: relative; }
            .ypp-badge { position: absolute; bottom: -2px; right: -2px; font-size: 14px;
                line-height: 1; z-index: 1; user-select: none; pointer-events: none;
                filter: drop-shadow(0 2px 4px #0008); transition: transform .2s; }
            #avatar-btn:hover .ypp-badge { transform: scale(1.3) rotate(15deg); }
            .ypp-placeholder { display: block; width: 100%; pointer-events: none; flex-shrink: 0; }
            #movie_player.ypp-floating { position: fixed !important;
                left: var(--ypp-x) !important; top: var(--ypp-y) !important;
                right: auto !important; bottom: auto !important;
                width: var(--ypp-width) !important; height: var(--ypp-height) !important;
                min-width: 0 !important; min-height: 0 !important;
                max-width: none !important; max-height: none !important;
                margin: 0 !important; padding: 0 !important; border: 0 !important;
                box-sizing: border-box !important; transform: none !important;
                display: block !important; opacity: 1 !important; visibility: visible !important;
                overflow: hidden !important; pointer-events: auto !important;
                z-index: 2147483000 !important; background: #000;
                border-radius: 0 0 8px 8px; box-shadow: 0 8px 24px #0008; }
            #movie_player.ypp-floating .html5-video-container {
                position: absolute !important; inset: 0 !important;
                width: 100% !important; height: 100% !important; }
            #movie_player.ypp-floating video.html5-main-video {
                width: 100% !important; height: 100% !important;
                top: 0 !important; left: 0 !important; object-fit: contain; }
            #movie_player.ypp-floating .ytp-chrome-bottom {
                left: 12px !important; right: 12px !important; width: calc(100% - 24px) !important; }
            .ypp-toolbar { position: fixed; display: flex; align-items: stretch;
                right: auto; bottom: auto; margin: 0; padding: 0; border: 0;
                box-sizing: border-box; min-width: 0; min-height: 0;
                max-width: none; max-height: none;
                z-index: 2147483001; background: #181818; color: #fff;
                border-radius: 8px 8px 0 0; box-shadow: 0 -2px 12px #0004; }
            #movie_player.ypp-floating::backdrop, .ypp-toolbar::backdrop {
                background: transparent; pointer-events: none; }
            .ypp-toolbar[hidden] { display: none !important; }
            .ypp-toolbar button { color: inherit; border: 0; background: transparent;
                font: 12px/1.2 Arial, sans-serif; padding: 0 10px; }
            .ypp-grip { flex: 1; text-align: left; cursor: grab; touch-action: none; }
            .ypp-grip:active { cursor: grabbing; }
            .ypp-close { cursor: pointer; border-radius: 0 8px 0 0; }
            .ypp-close:hover { background: #c00; }
            .ypp-toolbar button:focus-visible { outline: 2px solid #3ea6ff; outline-offset: -2px; }
            @media (prefers-reduced-motion: reduce) { .ypp-badge { transition: none; } }
        `;
        (document.head || document.documentElement).append(style);
        bodyObserver = new MutationObserver(onMutations);
        bodyObserver.observe(document.body, { childList: true, subtree: true });
        if (CONFIG.TITLE && document.head) {
            titleObserver = new MutationObserver(updateTitle);
            titleObserver.observe(document.head, { childList: true, subtree: true, characterData: true });
            updateTitle();
        }
        updateHeader();
        audio.scan();
        mini.bind();
        pip.bind();
        speed.bind();
        listen(window, 'yt-navigate-start', () => { mini.suspended = true; mini.disable(); });
        listen(window, 'yt-navigate-finish', () => {
            mini.suspended = false;
            pip.exit();
            schedule();
            updateTitle();
        });
        listen(window, 'yt-page-data-updated', () => schedule());
        listen(window, 'popstate', () => { mini.suspended = false; mini.disable(); schedule(); });
        listen(window, 'resize', () => mini.requestUpdate(), { passive: true });
        if (window.visualViewport) {
            listen(window.visualViewport, 'resize', () => mini.requestUpdate(), { passive: true });
            listen(window.visualViewport, 'scroll', () => mini.requestUpdate(), { passive: true });
        }
        if (!window.IntersectionObserver) {
            listen(window, 'scroll', () => mini.requestUpdate(), { passive: true });
        }
        listen(document, 'fullscreenchange', () => mini.requestUpdate());
        listen(document, 'enterpictureinpicture', () => mini.requestUpdate(), { capture: true });
        listen(document, 'leavepictureinpicture', () => mini.requestUpdate(), { capture: true });
        for (const type of ['playing', 'loadedmetadata', 'canplay']) {
            listen(document, type, event => {
                if (event.target instanceof HTMLVideoElement) {
                    audio.boost(event.target);
                    if (audio.context && audio.context.state !== 'running') {
                        audio.context.resume().then(() => audio.boost(event.target)).catch(() => {});
                    }
                }
                mini.evaluate();
            }, { capture: true });
        }
        if (CONFIG.VOLUME.ENABLED) {
            listen(document, 'pointerdown', event => audio.unlock(event), { capture: true, passive: true });
            listen(document, 'keydown', event => audio.unlock(event), { capture: true });
            listen(document, 'visibilitychange', () => {
                if (!document.hidden && audio.context?.state === 'running') audio.scan();
            });
        }
        listen(window, 'pageshow', () => { mini.suspended = false; schedule(); updateTitle(); });
        listen(window, 'pagehide', event => { if (!event.persisted) destroy(); });
    }

    sessionObserver = new MutationObserver(records => {
        if (!enabled || records.some(record => record.target.nodeType === 1
            && (record.target.closest(HEADER_SELECTOR)
                || [...record.addedNodes, ...record.removedNodes]
                    .some(node => matchesSubtree(node, HEADER_SELECTOR))))) {
            scheduleSession();
        }
    });
    sessionObserver.observe(document, { childList: true, subtree: true });
    for (const type of ['DOMContentLoaded', 'yt-navigate-finish', 'yt-page-data-updated',
        'popstate', 'pageshow']) {
        window.addEventListener(type, syncSession, { signal: sessionLifetime.signal });
    }
    window.addEventListener('pagehide', event => {
        if (event.persisted) return;
        sessionLifetime.abort();
        clearTimeout(sessionTimer);
        sessionObserver.disconnect();
        destroy();
    }, { signal: sessionLifetime.signal });
    syncSession();
})();