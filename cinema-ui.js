(function () {
    'use strict';

    var styleId = 'lampa-cinema-ui';
    var component = 'lampa_cinema_ui';
    var style = document.getElementById(styleId);
    var palettes = {
        teal: { accent: '#50e3c2', ink: '#071612' },
        violet: { accent: '#b69cff', ink: '#170d2b' },
        blue: { accent: '#72b7ff', ink: '#071629' },
        amber: { accent: '#ffc66d', ink: '#241606' }
    };

    function setting(name, fallback) {
        if (window.Lampa && Lampa.Storage && Lampa.Storage.field) {
            var value = Lampa.Storage.field('lcu_' + name);
            return value === undefined || value === null ? fallback : value;
        }
        return fallback;
    }

    function buildCss() {
        var palette = palettes[setting('accent', 'teal')] || palettes.teal;
        var radius = setting('rounded', true) ? '0.7em' : '0';
        var playerStyles = setting('player', true) ? `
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
        ` : '';

        return `
            :root {
                --lcu-bg: #090d15;
                --lcu-panel: #111925;
                --lcu-panel-soft: #182332;
                --lcu-text: #f4f7fb;
                --lcu-muted: #aab6c5;
                --lcu-accent: ${palette.accent};
                --lcu-accent-ink: ${palette.ink};
                --lcu-line: rgba(207, 224, 240, 0.14);
                --lcu-radius: ${radius};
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
                border-radius: var(--lcu-radius);
            }

            .card.focus .card__view::after,
            .card.hover .card__view::after {
                border-color: var(--lcu-accent);
                border-radius: calc(var(--lcu-radius) + 0.3em);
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

            ${playerStyles}
        `;
    }

    function render() {
        if (!style) {
            style = document.createElement('style');
            style.id = styleId;
            (document.head || document.documentElement).appendChild(style);
        }
        style.textContent = setting('enabled', true) ? buildCss() : '';
    }

    function registerSettings() {
        if (window.lampa_cinema_ui_settings_ready || !window.Lampa ||
            !Lampa.SettingsApi || !Lampa.SettingsApi.addComponent ||
            !Lampa.SettingsApi.addParam) return;

        window.lampa_cinema_ui_settings_ready = true;

        Lampa.Lang.add({
            lcu_settings: { en: 'Cinema UI', ru: 'Cinema UI' },
            lcu_enabled: { en: 'Enable Cinema UI', ru: 'Включить Cinema UI' },
            lcu_enabled_hint: { en: 'Turn the visual theme on or off.', ru: 'Включить или выключить оформление.' },
            lcu_accent: { en: 'Accent color', ru: 'Цвет акцента' },
            lcu_rounded: { en: 'Rounded posters', ru: 'Скругленные постеры' },
            lcu_rounded_hint: { en: 'Use soft corners on movie cards.', ru: 'Скруглять углы карточек фильмов.' },
            lcu_player: { en: 'Cinematic player controls', ru: 'Кинематографичный плеер' },
            lcu_player_hint: { en: 'Apply the matching style to player controls.', ru: 'Применить оформление к управлению плеером.' },
            lcu_teal: { en: 'Mint', ru: 'Мятный' },
            lcu_violet: { en: 'Violet', ru: 'Фиолетовый' },
            lcu_blue: { en: 'Sky blue', ru: 'Голубой' },
            lcu_amber: { en: 'Amber', ru: 'Янтарный' }
        });

        Lampa.SettingsApi.addComponent({
            component: component,
            name: Lampa.Lang.translate('lcu_settings'),
            icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M4 5h16v10H4zM2 17h20v2H2zm7-10v6h2V7zm4 2v4h2V9z"/></svg>',
            after: 'interface'
        });

        function addParam(name, type, fallback, field, values) {
            var param = { name: 'lcu_' + name, type: type, default: fallback };
            if (values) param.values = values;
            var fieldData = {
                name: Lampa.Lang.translate('lcu_' + field)
            };
            if (field !== 'accent') {
                fieldData.description = Lampa.Lang.translate('lcu_' + field + '_hint');
            }
            Lampa.SettingsApi.addParam({
                component: component,
                param: param,
                field: fieldData,
                onChange: render
            });
        }

        addParam('enabled', 'trigger', true, 'enabled');
        addParam('accent', 'select', 'teal', 'accent', {
            teal: Lampa.Lang.translate('lcu_teal'),
            violet: Lampa.Lang.translate('lcu_violet'),
            blue: Lampa.Lang.translate('lcu_blue'),
            amber: Lampa.Lang.translate('lcu_amber')
        });
        addParam('rounded', 'trigger', true, 'rounded');
        addParam('player', 'trigger', true, 'player');
        render();
    }

    render();

    if (window.appready) {
        registerSettings();
    } else if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') registerSettings();
        });
    }
})();