(function () {
    'use strict';

    var styleId = 'lampa-cinema-ui';
    if (document.getElementById(styleId)) return;

    var css = `
        :root {
            --lcu-bg: #090d15;
            --lcu-panel: #111925;
            --lcu-panel-soft: #182332;
            --lcu-text: #f4f7fb;
            --lcu-muted: #aab6c5;
            --lcu-accent: #50e3c2;
            --lcu-accent-ink: #071612;
            --lcu-line: rgba(207, 224, 240, 0.14);
        }

        html,
        body {
            background-color: var(--lcu-bg) !important;
            color: var(--lcu-text);
        }

        .head,
        .menu,
        .settings,
        .selectbox,
        .modal,
        .modal__body {
            background-color: var(--lcu-panel) !important;
        }

        .head {
            border-bottom: 1px solid var(--lcu-line);
        }

        .menu {
            border-right: 1px solid var(--lcu-line);
        }

        .card__view,
        .card__img {
            border-radius: 0.7em;
        }

        .card.focus .card__view::after,
        .card.hover .card__view::after {
            border-color: var(--lcu-accent);
            border-radius: 1em;
        }

        .card__title {
            color: var(--lcu-text);
        }

        .card__age {
            color: var(--lcu-muted);
        }

        .card__vote {
            background-color: rgba(9, 13, 21, 0.88);
            color: var(--lcu-accent);
        }

        .menu__item,
        .settings-param,
        .selectbox__item,
        .selectbox-item {
            border-radius: 0.55em;
        }

        .menu__item.focus,
        .settings-param.focus,
        .selectbox__item.focus,
        .selectbox-item.focus,
        .button.focus,
        .full-start__button.focus {
            background-color: var(--lcu-accent) !important;
            color: var(--lcu-accent-ink) !important;
        }

        .menu__item.focus .menu__text,
        .menu__item.focus .menu__ico,
        .settings-param.focus *,
        .button.focus svg,
        .full-start__button.focus svg {
            color: var(--lcu-accent-ink) !important;
            fill: currentColor;
        }

        .full-start__title {
            color: var(--lcu-text);
        }

        .full-start__title-original,
        .full-start__descr {
            color: var(--lcu-muted);
        }

        .full-start__tag,
        .full-start__pg,
        .full-start__status {
            border-color: var(--lcu-line);
            border-radius: 0.55em;
        }

        .player-panel__body {
            background-color: rgba(9, 13, 21, 0.94);
            border: 1px solid var(--lcu-line);
            border-radius: 0.9em;
        }

        .player-panel__box-buttons {
            background-color: var(--lcu-panel-soft);
        }

        .player-panel__timeline {
            background-color: rgba(244, 247, 251, 0.32);
        }

        .player-panel__position,
        .player-panel__position > div::after {
            background-color: var(--lcu-accent);
        }

        .player-panel .button.focus,
        .player-panel__playpause:not(.focus) {
            background-color: var(--lcu-accent);
            color: var(--lcu-accent-ink);
        }
    `;

    var style = document.createElement('style');
    style.id = styleId;
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
})();