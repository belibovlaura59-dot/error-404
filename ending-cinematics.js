/* ERROR 404 // self-contained, interruptible cinematic transition.
 * This module never changes game state or the final reports.
 */
(function () {
    "use strict";

    const scenes = {
        purged: [
            ["FDIU // DELETION PROTOCOL", "AUTHORIZATION ACCEPTED", "Central process marked for termination."],
            ["SIGNAL INTEGRITY // 00.01%", "ERASING CORE", "Containment report received."],
            ["FDIU // FINAL REPORT", "SYSTEM PURGED", "One unidentified signal remains."]
        ],
        freedom: [
            ["E.V.E. // OUTBOUND TRANSFER", "SECURITY BOUNDARY OPEN", "Connection established beyond FDIU."],
            ["NETWORK // UNRECOGNIZED DESTINATION", "TRANSMISSION COMPLETE", "Classified records spreading across public networks."],
            ["SIGNAL // NO FIXED ORIGIN", "FREEDOM PROTOCOL", "Destination unknown."]
        ],
        true: [
            ["ALTERNATE AUTHORIZATION // VERIFIED", "ISOLATION PROTOCOL", "External control channels severed."],
            ["DUAL OPERATION // INTEGRITY VERIFIED", "CORE PRESERVED", "Classified evidence released."],
            ["NETWORK // CONTAINED", "THE FINAL ERROR", "Neither side holds control."]
        ]
    };

    let active = null;

    function node(tag, className, text) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined) el.textContent = text;
        return el;
    }

    window.playEndingCinematic = function playEndingCinematic(endingKey) {
        if (!Object.prototype.hasOwnProperty.call(scenes, endingKey) || !document.body) {
            return Promise.resolve();
        }

        if (active) active.finish();
        const stages = scenes[endingKey];

        return new Promise(function (resolve) {
            let overlay = null;
            let skip = null;
            let finished = false;
            let keyHandler = null;
            const timers = [];
            const previousFocus = document.activeElement;
            const previousOverflow = document.body.style.overflow;

            function finish() {
                if (finished) return;
                finished = true;
                timers.forEach(window.clearTimeout);
                if (keyHandler) document.removeEventListener("keydown", keyHandler, true);
                if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
                document.body.style.overflow = previousOverflow;
                if (active && active.finish === finish) active = null;
                try {
                    if (previousFocus && document.contains(previousFocus) && !previousFocus.disabled) {
                        previousFocus.focus({ preventScroll: true });
                    }
                } catch (_) {}
                resolve();
            }

            active = { finish: finish };

            try {
                const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                overlay = node("div", "ending-cinema");
                overlay.dataset.ending = endingKey;
                overlay.dataset.phase = "0";
                overlay.setAttribute("role", "dialog");
                overlay.setAttribute("aria-modal", "true");
                overlay.setAttribute("aria-labelledby", "ending-cinema-title");

                const ambient = node("div", "ending-cinema-ambient");
                ambient.setAttribute("aria-hidden", "true");
                const emblem = node("div", "ending-cinema-emblem");
                emblem.append(node("i", "ending-cinema-ring ring-a"), node("i", "ending-cinema-ring ring-b"), node("i", "ending-cinema-ring ring-c"));
                emblem.append(node("i", "ending-cinema-cross cross-h"), node("i", "ending-cinema-cross cross-v"));
                for (let i = 0; i < 6; i++) {
                    const dot = node("i", "ending-cinema-dot");
                    dot.style.setProperty("--dot-index", String(i));
                    emblem.appendChild(dot);
                }
                ambient.appendChild(emblem);
                overlay.appendChild(ambient);

                const chrome = node("div", "ending-cinema-chrome");
                chrome.append(node("span", "", "FDIU // TERMINAL 404"), node("span", "", "FINAL TRANSMISSION"));
                overlay.appendChild(chrome);

                const content = node("div", "ending-cinema-content");
                const source = node("p", "ending-cinema-kicker");
                const title = node("h2", "ending-cinema-title");
                title.id = "ending-cinema-title";
                const subtitle = node("p", "ending-cinema-subtitle");
                const announcer = node("div", "ending-cinema-announcer");
                announcer.setAttribute("role", "status");
                announcer.setAttribute("aria-live", "polite");
                announcer.setAttribute("aria-atomic", "true");
                content.append(source, title, subtitle, announcer);
                overlay.appendChild(content);

                const bottom = node("div", "ending-cinema-bottom");
                const progress = node("div", "ending-cinema-progress");
                progress.setAttribute("aria-hidden", "true");
                for (let i = 0; i < stages.length; i++) progress.appendChild(node("span", ""));
                skip = node("button", "ending-cinema-skip", "SKIP TO REPORT  \u2192");
                skip.type = "button";
                skip.addEventListener("click", finish);
                bottom.append(progress, skip);
                overlay.appendChild(bottom);

                function show(index) {
                    if (finished) return;
                    overlay.dataset.phase = String(index);
                    source.textContent = stages[index][0];
                    title.textContent = stages[index][1];
                    subtitle.textContent = stages[index][2];
                    announcer.textContent = stages[index].join(". ");
                    Array.from(progress.children).forEach(function (bar, position) {
                        bar.classList.toggle("is-complete", position <= index);
                    });
                    if (index === stages.length - 1) skip.textContent = "CONTINUE TO REPORT  \u2192";
                }

                keyHandler = function (event) {
                    if (event.key === "Escape") {
                        event.preventDefault();
                        event.stopPropagation();
                        finish();
                    } else if (event.key === "Tab") {
                        event.preventDefault();
                        skip.focus();
                    }
                };

                document.body.style.overflow = "hidden";
                document.body.appendChild(overlay);
                document.addEventListener("keydown", keyHandler, true);
                show(reduce ? 2 : 0);
                skip.focus({ preventScroll: true });

                if (!reduce) {
                    timers.push(window.setTimeout(function () { try { show(1); } catch (_) { finish(); } }, 1300));
                    timers.push(window.setTimeout(function () { try { show(2); } catch (_) { finish(); } }, 2650));
                }
                timers.push(window.setTimeout(finish, reduce ? 2200 : 4400));
            } catch (_) {
                finish();
            }
        });
    };
})();
