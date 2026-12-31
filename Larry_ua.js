(function () {
    'use strict';

    var styleId = 'lampa-cinema-ui';
    var component = 'lampa_cinema_ui';
    var style = document.getElementById(styleId);
    var palettes = {
        mint: { accent: '#75f0ce', ink: '#10241d' },
        emerald: { accent: '#55d6a1', ink: '#10241d' },
        green: { accent: '#70d572', ink: '#102416' },
        lime: { accent: '#b5e65b', ink: '#1b260e' },
        yellow: { accent: '#f2e86d', ink: '#26240b' },
        gold: { accent: '#ffd166', ink: '#2a1d08' },
        amber: { accent: '#ffb45c', ink: '#2c1b08' },
        orange: { accent: '#ff9252', ink: '#2c1608' },
        coral: { accent: '#ff7770', ink: '#2c1010' },
        red: { accent: '#f35f74', ink: '#2b0c14' },
        rose: { accent: '#ff86a8', ink: '#2b101a' },
        pink: { accent: '#ff82cf', ink: '#2b1023' },
        fuchsia: { accent: '#e77eff', ink: '#25102b' },
        purple: { accent: '#cd8bff', ink: '#21112c' },
        violet: { accent: '#ab95ff', ink: '#19132b' },
        indigo: { accent: '#9297ff', ink: '#14182c' },
        blue: { accent: '#70a6ff', ink: '#101c30' },
        sky: { accent: '#75d2ff', ink: '#10212c' },
        cyan: { accent: '#61e6ed', ink: '#102529' },
        teal: { accent: '#51e6d0', ink: '#102622' }
    };
    var backgrounds = {
        midnight: { bg: '#090d15', panel: '#111925', soft: '#182332', rgb: '15, 24, 39' },
        oled: { bg: '#030405', panel: '#0b0d10', soft: '#15191e', rgb: '8, 10, 14' },
        plum: { bg: '#100a18', panel: '#1a1225', soft: '#241932', rgb: '27, 17, 39' }
    };
    var sizes = {
        normal: '16px',
        large: '18px',
        xlarge: '20px'
    };
    var menuDensities = {
        compact: { padding: '0.65em', text: '1.25em' },
        balanced: { padding: '0.9em', text: '1.4em' },
        spacious: { padding: '1.2em', text: '1.55em' }
    };
    var cardSizes = {
        compact: '10.75em',
        standard: '12.75em',
        large: '15em'
    };
    var surfaceOpacity = { clear: 0, subtle: 0.38, solid: 0.82 };
    var shapes = {
        square: { card: '0', control: '0.2em', focus: '0.3em' },
        soft: { card: '0.7em', control: '0.55em', focus: '1em' },
        round: { card: '1.1em', control: '0.9em', focus: '1.4em' }
    };

    function setting(name, fallback) {
        if (window.Lampa && Lampa.Storage && Lampa.Storage.field) {
            var value = Lampa.Storage.field('lcu_' + name);
            return value === undefined || value === null ? fallback : value;
        }
        return fallback;
    }

    function buildCss() {
        var palette = palettes[setting('accent', 'mint')] || palettes.mint;
        var background = backgrounds[setting('background', 'midnight')] || backgrounds.midnight;
        var size = sizes[setting('size', 'normal')] || sizes.normal;
        var menu = menuDensities[setting('menu', 'balanced')] || menuDensities.balanced;
        var cardWidth = cardSizes[setting('card_size', 'standard')] || cardSizes.standard;
        var opacity = surfaceOpacity[setting('surface', 'clear')];
        if (opacity === undefined) opacity = surfaceOpacity.clear;
        var surface = opacity ? 'rgba(' + background.rgb + ', ' + opacity + ')' : 'transparent';
        var shapeKey = setting('shape', setting('rounded', true) ? 'soft' : 'square');
        var shape = shapes[shapeKey] || shapes.soft;
        var line = 'rgba(207, 224, 240, 0.14)';
        var menuLook = setting('menu_look', 'pill');
        var focusStyles = setting('focus', true) ? `
            .selector.focus:not(.card):not(.menu__item),
            .settings-param.focus,
            .settings-folder.focus,
            .selectbox-item.focus,
            .selectbox__item.focus,
            .button.focus,
            .full-start__button.focus,
            .modal__button.focus,
            .head__action.focus,
            .head__action.hover,
            .search__mic.focus,
            .search-history-key.focus,
            .search-history-list.focus,
            .search-source.focus,
            .simple-keyboard .hg-button.focus,
            .torrent-item.focus,
            .torrent-file.focus,
            .torrent-serial.focus,
            .menu-edit-list__move.focus,
            .menu-edit-list__toggle.focus {
                background-color: ${palette.accent} !important;
                color: ${palette.ink} !important;
            }

            .settings-param.focus *,
            .selectbox-item.focus *,
            .selectbox__item.focus *,
            .button.focus svg,
            .full-start__button.focus svg,
            .modal__button.focus svg,
            .head__action.focus svg,
            .search__mic.focus svg,
            .search-history-list.focus svg {
                color: ${palette.ink} !important;
                fill: currentColor;
            }
        ` : '';
        var menuStyles = setting('focus', true) ? (menuLook === 'rail' ? `
            .menu__item.focus,
            .menu__item.traverse,
            .menu__item.hover {
                background-color: transparent !important;
                color: ${palette.accent} !important;
                border-left: 0.28em solid ${palette.accent};
            }

            .menu__item.focus .menu__ico,
            .menu__item.traverse .menu__ico,
            .menu__item.hover .menu__ico {
                color: ${palette.accent} !important;
            }
        ` : menuLook === 'soft' ? `
            .menu__item.focus,
            .menu__item.traverse,
            .menu__item.hover {
                background-color: ${background.soft} !important;
                color: ${palette.accent} !important;
                border-left: 0.28em solid ${palette.accent};
            }

            .menu__item.focus .menu__ico,
            .menu__item.traverse .menu__ico,
            .menu__item.hover .menu__ico {
                color: ${palette.accent} !important;
            }
        ` : `
            .menu__item.focus,
            .menu__item.traverse,
            .menu__item.hover {
                background-color: ${palette.accent} !important;
                color: ${palette.ink} !important;
                border-left: 0.28em solid ${palette.accent};
            }

            .menu__item.focus .menu__ico,
            .menu__item.traverse .menu__ico,
            .menu__item.hover .menu__ico {
                color: ${palette.ink} !important;
            }
        `) : '';
        var headerStyle = setting('header', 'clear');
        var headerStyles = headerStyle === 'solid' ? `
            .head {
                background-color: ${background.panel} !important;
                border-bottom: 1px solid ${line};
            }
        ` : headerStyle === 'line' ? `
            .head {
                background-color: ${surface} !important;
                border-bottom: 1px solid ${palette.accent};
            }
        ` : `
            .head {
                background-color: transparent !important;
                border-bottom: 1px solid transparent;
            }
        `;
        var cardInfoStyles = setting('card_info', true) ? '' : `
            .card__age,
            .card__vote {
                display: none !important;
            }
        `;
        var settingsStyles = `
            body.settings--open .settings__content,
            body.settings--open .settings-input__content,
            body.settings--open .selectbox,
            body.settings--open .selectbox__content,
            body.settings--open .modal,
            body.settings--open .modal__content,
            body.settings--open .modal__body {
                background-color: ${background.panel} !important;
                color: #f4f7fb;
            }

            body.settings--open .settings__content .settings-param,
            body.settings--open .settings__content .settings-folder,
            body.settings--open .settings__content .settings-param-title,
            body.settings--open .settings__content .settings-param-text,
            body.settings--open .settings__content .settings-param__label,
            body.settings--open .settings-input__bar,
            body.settings--open .settings-input__keypad .hg-button,
            body.settings--open .selectbox-item,
            body.settings--open .selectbox__item,
            body.settings--open .modal__button,
            body.settings--open .button {
                background-color: ${background.soft} !important;
                color: #f4f7fb;
            }

            body.settings--open .settings-param__descr,
            body.settings--open .selectbox-item__subtitle {
                color: #d0d8e2;
            }

            body.settings--open .settings-input__bar,
            body.settings--open .settings-input__content input,
            body.settings--open .settings-input__content textarea {
                border: 1px solid ${line};
                color: #f4f7fb;
            }
        `;
        var playerStyles = setting('player', true) ? `
            .player-panel__body {
                background-color: ${surface};
                border: 1px solid ${line};
                border-radius: ${shape.control};
            }

            .player-panel__box-buttons {
                background-color: ${surface};
            }

            .player-panel__timeline {
                background-color: ${surface};
            }

            .player-panel__position,
            .player-panel__position > div::after {
                background-color: ${palette.accent};
            }

            .player-panel .button.focus,
            .player-panel__playpause:not(.focus) {
                background-color: ${palette.accent};
                color: ${palette.ink};
            }
        ` : '';

        return `
            body {
                background-color: transparent !important;
                color: #f4f7fb;
                font-size: ${size} !important;
            }

            html {
                background-color: transparent !important;
            }

            .background {
                background-color: ${background.bg};
            }

            .head,
            .menu,
            .selectbox,
            .selectbox__content,
            .modal,
            .modal__content,
            .modal__body,
            .search__bar,
            .torrent-item,
            .torrent-file,
            .torrent-serial,
            .menu-edit-list__item {
                background-color: ${surface} !important;
            }

            .settings__content,
            .settings-input__content {
                background-color: ${background.panel} !important;
                border-left: 1px solid ${line};
            }

            .settings__content,
            .settings-input__content,
            .selectbox__content,
            .modal__content {
                border-radius: 0;
            }

            .head {
                border-bottom: 1px solid ${line};
            }

            .head__title,
            .menu__text,
            .settings__title,
            .settings-param__name,
            .settings-param__value,
            .selectbox__title,
            .selectbox-item__title,
            .modal__title,
            .full-start__title,
            .torrent-item__title,
            .torrent-file__title,
            .torrent-serial__title {
                color: #f4f7fb;
            }

            .items-line__head {
                border-bottom: 1px solid ${line};
                padding-bottom: 0.55em;
            }

            .items-line__title {
                font-size: 1.7em;
                font-weight: 600;
                letter-spacing: 0.02em;
            }

            .items-line__more,
            .navigation-tabs {
                background-color: ${surface} !important;
                border-radius: ${shape.control};
            }

            .menu__split {
                border-color: ${line};
            }

            .menu__item {
                padding-top: ${menu.padding};
                padding-bottom: ${menu.padding};
                border-radius: ${shape.control};
                border-left: 0.28em solid transparent;
                margin-top: 0.14em;
            }

            .menu__text {
                font-size: ${menu.text};
            }

            .settings-param,
            .selectbox-item,
            .selectbox__item,
            .modal__button,
            .torrent-item,
            .torrent-file,
            .torrent-serial,
            .search__bar {
                border-radius: ${shape.control};
            }

            .card__view,
            .card__img,
            .full-start__img {
                border-radius: ${shape.card};
                background-color: transparent;
            }

            .card:not(.card--wide):not(.card--collection) {
                width: ${cardWidth};
            }

            .card.focus .card__view::after,
            .card.hover .card__view::after,
            .torrent-item.focus::after {
                border-color: ${palette.accent};
                border-radius: ${shape.focus};
            }

            .card__title {
                color: #f4f7fb;
            }

            .card__age,
            .full-start__title-original,
            .full-start__descr,
            .settings-param__descr,
            .selectbox-item__subtitle,
            .torrent-item__details {
                color: #aab6c5;
            }

            .card__vote {
                background-color: ${surface};
                color: ${palette.accent};
            }

            .full-start__tag,
            .full-start__pg,
            .full-start__status,
            .full-start__button,
            .button,
            .modal__button,
            .selectbox-item,
            .selectbox__item,
            .search-history-key,
            .search-history-list,
            .search-source,
            .simple-keyboard .hg-row .hg-button,
            .torrent-item,
            .torrent-file,
            .torrent-serial,
            .menu-edit-list__item {
                background-color: ${surface} !important;
            }

            .full-start__tag,
            .full-start__pg,
            .full-start__status {
                border-color: ${line};
                border-radius: ${shape.control};
            }

            .search__bar,
            .simple-keyboard .hg-row .hg-button,
            .settings-param__label {
                border-radius: ${shape.control};
            }

            .full-start__button,
            .button,
            .modal__button,
            .head__action,
            .search-history-key,
            .search-history-list,
            .search-source {
                border-radius: ${shape.control};
            }

            .simple-keyboard .hg-row .hg-button.focus {
                border-color: ${palette.accent};
            }

            ${cardInfoStyles}
            ${settingsStyles}
            ${focusStyles}
            ${menuStyles}
            ${headerStyles}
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
            lcu_menu_look: { en: 'Main menu design', ru: 'Стиль главного меню' },
            lcu_menu_look_hint: { en: 'Choose filled, soft, or accent-rail menu focus.', ru: 'Выберите заливку, мягкую подсветку или цветную линию фокуса.' },
            lcu_header: { en: 'Header design', ru: 'Стиль верхней панели' },
            lcu_header_hint: { en: 'Choose a clear, accent-line, or solid header.', ru: 'Выберите прозрачную панель, линию акцента или плотный фон.' },
            lcu_card_size: { en: 'Poster size', ru: 'Размер постеров' },
            lcu_card_size_hint: { en: 'Choose how many posters fit in a row.', ru: 'Настройте размер постеров в строке.' },
            lcu_card_info: { en: 'Show poster details', ru: 'Показывать данные постера' },
            lcu_card_info_hint: { en: 'Show or hide year and rating on cards.', ru: 'Показывать или скрывать год и рейтинг.' },
            lcu_background: { en: 'Background theme', ru: 'Цветовая тема' },
            lcu_size: { en: 'Interface size', ru: 'Размер интерфейса' },
            lcu_menu: { en: 'Menu spacing', ru: 'Интервалы меню' },
            lcu_focus: { en: 'Accent focus highlight', ru: 'Цветовая подсветка фокуса' },
            lcu_background_hint: { en: 'Choose the dark background used across the app.', ru: 'Выберите темный фон для приложения.' },
            lcu_size_hint: { en: 'Increase text and controls for easier viewing.', ru: 'Увеличить текст и элементы управления.' },
            lcu_menu_hint: { en: 'Choose compact or more spacious menu items.', ru: 'Выберите плотность пунктов меню.' },
            lcu_focus_hint: { en: 'Use the selected accent on focused controls.', ru: 'Подсвечивать выбранные элементы цветом акцента.' },
            lcu_surface: { en: 'Surface transparency', ru: 'Прозрачность элементов' },
            lcu_surface_hint: { en: 'Choose transparent, lightly tinted, or solid surfaces. Settings stay opaque.', ru: 'Выберите прозрачные, полупрозрачные или плотные панели. Настройки остаются непрозрачными.' },
            lcu_shape: { en: 'Corner style', ru: 'Форма углов' },
            lcu_shape_hint: { en: 'Set the shape of posters and controls.', ru: 'Настройте форму постеров и элементов управления.' },
            lcu_pill: { en: 'Filled accent', ru: 'Заливка акцентом' },
            lcu_menu_soft: { en: 'Soft highlight', ru: 'Мягкая подсветка' },
            lcu_rail: { en: 'Accent rail', ru: 'Цветная линия' },
            lcu_line_style: { en: 'Accent line', ru: 'Линия акцента' },
            lcu_mint: { en: 'Mint', ru: 'Мятный' },
            lcu_emerald: { en: 'Emerald', ru: 'Изумрудный' },
            lcu_green: { en: 'Green', ru: 'Зеленый' },
            lcu_lime: { en: 'Lime', ru: 'Лаймовый' },
            lcu_yellow: { en: 'Yellow', ru: 'Желтый' },
            lcu_gold: { en: 'Gold', ru: 'Золотой' },
            lcu_amber: { en: 'Amber', ru: 'Янтарный' },
            lcu_orange: { en: 'Orange', ru: 'Оранжевый' },
            lcu_coral: { en: 'Coral', ru: 'Коралловый' },
            lcu_red: { en: 'Red', ru: 'Красный' },
            lcu_rose: { en: 'Rose', ru: 'Розовый' },
            lcu_pink: { en: 'Pink', ru: 'Розовый яркий' },
            lcu_fuchsia: { en: 'Fuchsia', ru: 'Фуксия' },
            lcu_purple: { en: 'Purple', ru: 'Пурпурный' },
            lcu_violet: { en: 'Violet', ru: 'Фиолетовый' },
            lcu_indigo: { en: 'Indigo', ru: 'Индиго' },
            lcu_blue: { en: 'Blue', ru: 'Синий' },
            lcu_sky: { en: 'Sky blue', ru: 'Небесно-голубой' },
            lcu_cyan: { en: 'Cyan', ru: 'Циан' },
            lcu_teal: { en: 'Teal', ru: 'Бирюзовый' },
            lcu_midnight: { en: 'Midnight blue', ru: 'Полночный синий' },
            lcu_oled: { en: 'OLED black', ru: 'Черный OLED' },
            lcu_plum: { en: 'Deep plum', ru: 'Темная слива' },
            lcu_normal: { en: 'Standard', ru: 'Обычный' },
            lcu_large: { en: 'Large', ru: 'Крупный' },
            lcu_xlarge: { en: 'Extra large', ru: 'Очень крупный' },
            lcu_card_compact: { en: 'Compact', ru: 'Компактные' },
            lcu_card_standard: { en: 'Standard', ru: 'Стандартные' },
            lcu_card_large: { en: 'Large', ru: 'Крупные' },
            lcu_compact: { en: 'Compact', ru: 'Компактное' },
            lcu_balanced: { en: 'Balanced', ru: 'Стандартное' },
            lcu_spacious: { en: 'Spacious', ru: 'Просторное' },
            lcu_clear: { en: 'Fully transparent', ru: 'Полностью прозрачные' },
            lcu_subtle: { en: 'Soft tint', ru: 'Легкий оттенок' },
            lcu_solid: { en: 'Mostly solid', ru: 'Плотные панели' },
            lcu_square: { en: 'Square', ru: 'Квадратные' },
            lcu_soft: { en: 'Soft', ru: 'Мягкие' },
            lcu_round: { en: 'Round', ru: 'Круглые' }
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
        addParam('accent', 'select', 'mint', 'accent', {
            mint: Lampa.Lang.translate('lcu_mint'),
            emerald: Lampa.Lang.translate('lcu_emerald'),
            green: Lampa.Lang.translate('lcu_green'),
            lime: Lampa.Lang.translate('lcu_lime'),
            yellow: Lampa.Lang.translate('lcu_yellow'),
            gold: Lampa.Lang.translate('lcu_gold'),
            amber: Lampa.Lang.translate('lcu_amber'),
            orange: Lampa.Lang.translate('lcu_orange'),
            coral: Lampa.Lang.translate('lcu_coral'),
            red: Lampa.Lang.translate('lcu_red'),
            rose: Lampa.Lang.translate('lcu_rose'),
            pink: Lampa.Lang.translate('lcu_pink'),
            fuchsia: Lampa.Lang.translate('lcu_fuchsia'),
            purple: Lampa.Lang.translate('lcu_purple'),
            violet: Lampa.Lang.translate('lcu_violet'),
            indigo: Lampa.Lang.translate('lcu_indigo'),
            blue: Lampa.Lang.translate('lcu_blue'),
            sky: Lampa.Lang.translate('lcu_sky'),
            cyan: Lampa.Lang.translate('lcu_cyan'),
            teal: Lampa.Lang.translate('lcu_teal')
        });
        addParam('background', 'select', 'midnight', 'background', {
            midnight: Lampa.Lang.translate('lcu_midnight'),
            oled: Lampa.Lang.translate('lcu_oled'),
            plum: Lampa.Lang.translate('lcu_plum')
        });
        addParam('size', 'select', 'normal', 'size', {
            normal: Lampa.Lang.translate('lcu_normal'),
            large: Lampa.Lang.translate('lcu_large'),
            xlarge: Lampa.Lang.translate('lcu_xlarge')
        });
        addParam('menu', 'select', 'balanced', 'menu', {
            compact: Lampa.Lang.translate('lcu_compact'),
            balanced: Lampa.Lang.translate('lcu_balanced'),
            spacious: Lampa.Lang.translate('lcu_spacious')
        });
        addParam('menu_look', 'select', 'pill', 'menu_look', {
            pill: Lampa.Lang.translate('lcu_pill'),
            soft: Lampa.Lang.translate('lcu_menu_soft'),
            rail: Lampa.Lang.translate('lcu_rail')
        });
        addParam('header', 'select', 'clear', 'header', {
            clear: Lampa.Lang.translate('lcu_clear'),
            line: Lampa.Lang.translate('lcu_line_style'),
            solid: Lampa.Lang.translate('lcu_solid')
        });
        addParam('card_size', 'select', 'standard', 'card_size', {
            compact: Lampa.Lang.translate('lcu_card_compact'),
            standard: Lampa.Lang.translate('lcu_card_standard'),
            large: Lampa.Lang.translate('lcu_card_large')
        });
        addParam('card_info', 'trigger', true, 'card_info');
        addParam('surface', 'select', 'clear', 'surface', {
            clear: Lampa.Lang.translate('lcu_clear'),
            subtle: Lampa.Lang.translate('lcu_subtle'),
            solid: Lampa.Lang.translate('lcu_solid')
        });
        addParam('shape', 'select', 'soft', 'shape', {
            square: Lampa.Lang.translate('lcu_square'),
            soft: Lampa.Lang.translate('lcu_soft'),
            round: Lampa.Lang.translate('lcu_round')
        });
        addParam('focus', 'trigger', true, 'focus');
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