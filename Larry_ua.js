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
        plum: { bg: '#100a18', panel: '#1a1225', soft: '#241932', rgb: '27, 17, 39' },
        graphite: { bg: '#0b1017', panel: '#141c27', soft: '#1d2937', rgb: '20, 28, 39' },
        navy: { bg: '#071321', panel: '#0e2035', soft: '#17304b', rgb: '14, 32, 53' },
        ocean: { bg: '#06151c', panel: '#0d252f', soft: '#153641', rgb: '13, 37, 47' },
        arctic: { bg: '#08171d', panel: '#102a32', soft: '#1a3b45', rgb: '16, 42, 50' },
        forest: { bg: '#08160e', panel: '#11251a', soft: '#1b3525', rgb: '17, 37, 26' },
        jade: { bg: '#071915', panel: '#0e2b25', soft: '#164037', rgb: '14, 43, 37' },
        olive: { bg: '#151609', panel: '#282910', soft: '#3a3b19', rgb: '40, 41, 16' },
        bronze: { bg: '#170f07', panel: '#2a1b0b', soft: '#3d2911', rgb: '42, 27, 11' },
        ember: { bg: '#190b07', panel: '#2c160e', soft: '#402116', rgb: '44, 22, 14' },
        ruby: { bg: '#18080d', panel: '#2b111a', soft: '#401b28', rgb: '43, 17, 26' },
        crimson: { bg: '#1a0810', panel: '#2f101d', soft: '#451b2c', rgb: '47, 16, 29' },
        rosewood: { bg: '#190b13', panel: '#2e1723', soft: '#442234', rgb: '46, 23, 35' },
        lavender: { bg: '#120e1c', panel: '#211b31', soft: '#302744', rgb: '33, 27, 49' },
        iris: { bg: '#110b1e', panel: '#201637', soft: '#30234d', rgb: '32, 22, 55' },
        cobalt: { bg: '#080f26', panel: '#111d40', soft: '#1a2d59', rgb: '17, 29, 64' },
        royal: { bg: '#0b0a20', panel: '#19183a', soft: '#252757', rgb: '25, 24, 58' },
        slate: { bg: '#0c1119', panel: '#171f2b', soft: '#222d3b', rgb: '23, 31, 43' },
        storm: { bg: '#0b171e', panel: '#162731', soft: '#203946', rgb: '22, 39, 49' },
        mocha: { bg: '#150e0a', panel: '#251a13', soft: '#36261b', rgb: '37, 26, 19' },
        obsidian: { bg: '#05070b', panel: '#0d1119', soft: '#161d29', rgb: '13, 17, 25' },
        sapphire: { bg: '#081126', panel: '#111f43', soft: '#1b315e', rgb: '17, 31, 67' },
        petrol: { bg: '#071719', panel: '#102d30', soft: '#194246', rgb: '16, 45, 48' },
        pine: { bg: '#09150b', panel: '#142619', soft: '#1e3823', rgb: '20, 38, 25' },
        burgundy: { bg: '#17070b', panel: '#2a1018', soft: '#401b27', rgb: '42, 16, 24' },
        amethyst: { bg: '#110a1d', panel: '#201437', soft: '#312151', rgb: '32, 20, 55' },
        copper: { bg: '#160c07', panel: '#2b1a10', soft: '#412815', rgb: '43, 26, 16' },
        charcoal: { bg: '#0b0c10', panel: '#191b21', soft: '#292c34', rgb: '25, 27, 33' }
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
    var menuOpacities = { subtle: 0.55, strong: 0.78, opaque: 0.96 };
    var menuWidths = { compact: '15em', standard: '18em', wide: '21em' };
    var menuIconSizes = { small: '0.9em', standard: '1em', large: '1.2em' };
    var menuShadows = {
        none: 'none',
        soft: '0 0.5em 2em rgba(0, 0, 0, 0.22)',
        strong: '0 0.7em 2.4em rgba(0, 0, 0, 0.42)'
    };
    var headerOpacities = { subtle: 0.58, strong: 0.82, opaque: 0.98 };
    var headerHeights = { compact: '0.92em', standard: '1em', tall: '1.1em' };
    var cornerWidths = { thin: '0.12em', standard: '0.2em', bold: '0.3em' };
    var posterSizes = { standard: 'w300', high: 'w500' };
    var surfaceOpacity = { clear: 0, subtle: 0.38, solid: 0.82 };
    var shapes = {
        square: { card: '0', control: '0.2em', focus: '0.3em' },
        soft: { card: '0.7em', control: '0.55em', focus: '1em' },
        round: { card: '1.1em', control: '0.9em', focus: '1.4em' }
    };
    var colorSettingNames = {
        accent: true,
        background: true,
        menu_background: true,
        menu_color: true,
        menu_text_color: true,
        menu_focus_color: true,
        menu_line_color: true,
        header_color: true,
        header_text_color: true,
        header_line_color: true,
        corner_color: true,
        surface_color: true,
        focus_color: true,
        row_title_color: true,
        card_title_color: true,
        badge_color: true,
        divider_color: true
    };
    var colorSettingDefaults = {
        accent: 'mint',
        background: 'midnight',
        menu_background: 'surface',
        menu_color: 'blue',
        menu_text_color: 'auto',
        menu_focus_color: 'mint',
        menu_line_color: 'cyan',
        header_color: 'blue',
        header_text_color: 'auto',
        header_line_color: 'cyan',
        corner_color: 'mint',
        surface_color: 'theme',
        focus_color: 'accent',
        row_title_color: 'default',
        card_title_color: 'default',
        badge_color: 'accent',
        divider_color: 'default'
    };
    var activeColorSetting = '';

    function setting(name, fallback) {
        if (window.Lampa && Lampa.Storage && Lampa.Storage.field) {
            var value = Lampa.Storage.field('lcu_' + name);
            return value === undefined || value === null ? fallback : value;
        }
        return fallback;
    }

    function colorOptions() {
        var options = {};
        for (var name in palettes) {
            if (Object.prototype.hasOwnProperty.call(palettes, name)) {
                options[name] = Lampa.Lang.translate('lcu_' + name);
            }
        }
        return options;
    }

    function colorOptionsWith(key, labelKey) {
        var options = {};
        options[key] = Lampa.Lang.translate(labelKey);
        var colors = colorOptions();
        for (var name in colors) {
            if (Object.prototype.hasOwnProperty.call(colors, name)) options[name] = colors[name];
        }
        return options;
    }

    function textColorOptions() {
        var options = colorOptionsWith('auto', 'lcu_auto_contrast');
        options.light = Lampa.Lang.translate('lcu_white');
        options.dark = Lampa.Lang.translate('lcu_dark');
        options.accent = Lampa.Lang.translate('lcu_selected_color');
        return options;
    }

    function optionPreviewColor(name, value) {
        if (palettes[value]) return palettes[value].accent;
        if (backgrounds[value]) return backgrounds[value].panel;
        if (name === 'menu_text_color') {
            var menuMode = setting('menu_background', 'surface');
            if (value === 'light') return '#f4f7fb';
            if (value === 'dark') return '#10141b';
            if (value === 'accent') return (palettes[setting('menu_color', 'blue')] || palettes.blue).ink;
            if (value === 'auto') {
                if (menuMode === 'custom') return (palettes[setting('menu_color', 'blue')] || palettes.blue).ink;
                if (menuMode === 'accent') return (palettes[setting('accent', 'mint')] || palettes.mint).ink;
                return '#f4f7fb';
            }
        }
        if (name === 'header_text_color') {
            if (value === 'light') return '#f4f7fb';
            if (value === 'dark') return '#10141b';
            if (value === 'accent' || (value === 'auto' && setting('header', 'clear') === 'solid')) {
                return (palettes[setting('header_color', 'blue')] || palettes.blue).ink;
            }
            if (value === 'auto') return '#f4f7fb';
        }
        if (name === 'menu_background') {
            if (value === 'theme') {
                return (backgrounds[setting('background', 'midnight')] || backgrounds.midnight).panel;
            }
            if (value === 'accent') return (palettes[setting('accent', 'mint')] || palettes.mint).accent;
            if (value === 'custom') {
                var customMenuColor = palettes[setting('menu_color', 'blue')] || palettes.blue;
                var customMenuOpacity = menuOpacities[setting('menu_opacity', 'opaque')] || menuOpacities.opaque;
                return rgba(customMenuColor.accent, customMenuOpacity);
            }
            if (value === 'surface') {
                var surfaceLevel = surfaceOpacity[setting('surface', 'clear')];
                if (!surfaceLevel) return 'transparent';
                var selectedSurfaceColor = palettes[setting('surface_color', 'theme')];
                if (selectedSurfaceColor) return rgba(selectedSurfaceColor.accent, surfaceLevel);
                var selectedBackground = backgrounds[setting('background', 'midnight')] || backgrounds.midnight;
                return 'rgba(' + selectedBackground.rgb + ', ' + surfaceLevel + ')';
            }
            if (value === 'transparent') return 'transparent';
        }
        if (name === 'surface_color' && value === 'theme') {
            return (backgrounds[setting('background', 'midnight')] || backgrounds.midnight).panel;
        }
        if (name === 'focus_color' && value === 'accent') {
            return (palettes[setting('accent', 'mint')] || palettes.mint).accent;
        }
        if ((name === 'row_title_color' || name === 'card_title_color' || name === 'divider_color') &&
            value === 'default') {
            return name === 'divider_color' ? 'rgba(207, 224, 240, 0.14)' : '#f4f7fb';
        }
        if (name === 'badge_color' && value === 'accent') {
            return (palettes[setting('accent', 'mint')] || palettes.mint).accent;
        }
        if (name === 'surface' && value === 'clear') return 'transparent';
        return '';
    }

    function installColorPickerPreviews() {
        if (!Lampa.Select || !Lampa.Select.show || window.lcu_color_picker_wrapped) return;
        window.lcu_color_picker_wrapped = true;
        document.addEventListener('keydown', function () {
            var focused = document.querySelector('.settings-param.focus[data-name^="lcu_"]');
            var name = focused && focused.getAttribute('data-name').slice(4);
            activeColorSetting = colorSettingNames[name] ? name : '';
        }, true);
        document.addEventListener('pointerdown', function (event) {
            var row = event.target.closest && event.target.closest('.settings-param[data-name^="lcu_"]');
            var name = row && row.getAttribute('data-name').slice(4);
            activeColorSetting = colorSettingNames[name] ? name : '';
        }, true);
        var show = Lampa.Select.show;
        Lampa.Select.show = function (options) {
            var colorSetting = activeColorSetting;
            activeColorSetting = '';
            if (colorSetting && options && options.items && Lampa.Template && Lampa.Template.get) {
                options.items.forEach(function (item) {
                    var color = optionPreviewColor(colorSetting, item.value);
                    if (!color) return;
                    var html = Lampa.Template.get('selectbox_item', item);
                    var title = html && html.find && html.find('.selectbox-item__title');
                    if (!title || !title.length) return;
                    var swatch = document.createElement('span');
                    swatch.className = 'lcu-color-option-preview';
                    swatch.style.backgroundColor = color;
                    title.prepend(swatch);
                    item.html = html;
                });
            }
            activeColorSetting = '';
            return show.apply(this, arguments);
        };
    }

    function rgba(hex, opacity) {
        var value = hex.replace('#', '');
        return 'rgba(' + parseInt(value.substr(0, 2), 16) + ', ' +
            parseInt(value.substr(2, 2), 16) + ', ' +
            parseInt(value.substr(4, 2), 16) + ', ' + opacity + ')';
    }

    function applyPosterQuality() {
        if (window.Lampa && Lampa.Storage && Lampa.Storage.set) {
            var quality = posterSizes[setting('poster_quality', 'high')] || posterSizes.high;
            if (!Lampa.Storage.field || Lampa.Storage.field('poster_size') !== quality) {
                Lampa.Storage.set('poster_size', quality);
            }
        }
    }

    function applyCardQuality() {
        if (window.Lampa && Lampa.Storage && Lampa.Storage.set) {
            var enabled = !!setting('show_source_quality', true);
            if (!Lampa.Storage.field || Lampa.Storage.field('card_quality') !== enabled) {
                Lampa.Storage.set('card_quality', enabled);
            }
        }
    }

    function buildCss() {
        var palette = palettes[setting('accent', 'mint')] || palettes.mint;
        var background = backgrounds[setting('background', 'midnight')] || backgrounds.midnight;
        var size = sizes[setting('size', 'normal')] || sizes.normal;
        var menu = menuDensities[setting('menu', 'balanced')] || menuDensities.balanced;
        var cardWidth = cardSizes[setting('card_size', 'standard')] || cardSizes.standard;
        var opacity = surfaceOpacity[setting('surface', 'clear')];
        if (opacity === undefined) opacity = surfaceOpacity.clear;
        var surfaceColorChoice = setting('surface_color', 'theme');
        var surfaceColor = palettes[surfaceColorChoice];
        var surfaceRgb = surfaceColor ?
            parseInt(surfaceColor.accent.substr(1, 2), 16) + ', ' +
            parseInt(surfaceColor.accent.substr(3, 2), 16) + ', ' +
            parseInt(surfaceColor.accent.substr(5, 2), 16) : background.rgb;
        var surface = opacity ? 'rgba(' + surfaceRgb + ', ' + opacity + ')' : 'transparent';
        var menuBackgroundMode = setting('menu_background', 'surface');
        var menuColor = palettes[setting('menu_color', 'blue')] || palettes.blue;
        var menuOpacity = menuOpacities[setting('menu_opacity', 'opaque')] || menuOpacities.opaque;
        var dividerColorChoice = setting('divider_color', 'default');
        var dividerColor = palettes[dividerColorChoice];
        var line = dividerColor ? rgba(dividerColor.accent, 0.38) : 'rgba(207, 224, 240, 0.14)';
        var focusColorChoice = setting('focus_color', 'accent');
        var focusColor = focusColorChoice === 'accent' ? palette : palettes[focusColorChoice] || palette;
        var rowTitleChoice = setting('row_title_color', 'default');
        var rowTitleColor = palettes[rowTitleChoice] ? palettes[rowTitleChoice].accent : '#f4f7fb';
        var cardTitleChoice = setting('card_title_color', 'default');
        var cardTitleColor = palettes[cardTitleChoice] ? palettes[cardTitleChoice].accent : '#f4f7fb';
        var badgeColorChoice = setting('badge_color', 'accent');
        var badgeColor = badgeColorChoice === 'accent' ? palette : palettes[badgeColorChoice] || palette;
        var menuSurface = menuBackgroundMode === 'theme' ? background.panel :
            menuBackgroundMode === 'accent' ? palette.accent :
                menuBackgroundMode === 'custom' ? rgba(menuColor.accent, menuOpacity) :
                menuBackgroundMode === 'transparent' ? 'transparent' : surface;
        var menuTextMode = setting('menu_text_color', 'auto');
        var menuTextColor = palettes[menuTextMode] ? palettes[menuTextMode].accent :
            menuTextMode === 'dark' ? '#10141b' :
            menuTextMode === 'accent' || (menuTextMode === 'auto' && menuBackgroundMode === 'custom') ?
                menuColor.ink :
                menuTextMode === 'auto' && menuBackgroundMode === 'accent' ? palette.ink : '#f4f7fb';
        var menuLineMode = setting('menu_line', 'subtle');
        var menuLineColor = palettes[setting('menu_line_color', 'cyan')] || palettes.cyan;
        var menuBorder = menuLineMode === 'accent' ? menuLineColor.accent :
            menuLineMode === 'subtle' ? line : 'transparent';
        var menuFocusColor = palettes[setting('menu_focus_color', 'mint')] || palettes.mint;
        var menuWidth = menuWidths[setting('menu_width', 'standard')] || menuWidths.standard;
        var menuIconSize = menuIconSizes[setting('menu_icon_size', 'standard')] || menuIconSizes.standard;
        var menuShadow = menuShadows[setting('menu_shadow', 'soft')] || menuShadows.soft;
        var headerColor = palettes[setting('header_color', 'blue')] || palettes.blue;
        var headerOpacity = headerOpacities[setting('header_opacity', 'opaque')] || headerOpacities.opaque;
        var headerTextMode = setting('header_text_color', 'auto');
        var headerTextColor = palettes[headerTextMode] ? palettes[headerTextMode].accent :
            headerTextMode === 'dark' ? '#10141b' :
            headerTextMode === 'accent' ||
                (headerTextMode === 'auto' && setting('header', 'clear') === 'solid') ?
                headerColor.ink : '#f4f7fb';
        var headerLineColor = palettes[setting('header_line_color', 'cyan')] || palettes.cyan;
        var headerHeight = headerHeights[setting('header_height', 'standard')] || headerHeights.standard;
        var headerActions = setting('header_actions', 'subtle');
        var cornerColor = palettes[setting('corner_color', 'mint')] || palettes.mint;
        var cornerWidth = cornerWidths[setting('corner_width', 'standard')] || cornerWidths.standard;
        var shapeKey = setting('shape', setting('rounded', true) ? 'soft' : 'square');
        var shape = shapes[shapeKey] || shapes.soft;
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
                background-color: ${focusColor.accent} !important;
                color: ${focusColor.ink} !important;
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
                color: ${focusColor.ink} !important;
                fill: currentColor;
            }
        ` : '';
        var menuStyles = setting('focus', true) ? (menuLook === 'rail' ? `
            .menu__item.focus,
            .menu__item.traverse,
            .menu__item.hover {
                background-color: transparent !important;
                color: ${menuFocusColor.accent} !important;
                border-left: 0.28em solid ${menuFocusColor.accent};
            }

            .menu__item.focus .menu__ico,
            .menu__item.traverse .menu__ico,
            .menu__item.hover .menu__ico {
                color: ${menuFocusColor.accent} !important;
            }
        ` : menuLook === 'soft' ? `
            .menu__item.focus,
            .menu__item.traverse,
            .menu__item.hover {
                background-color: ${background.soft} !important;
                color: ${menuFocusColor.accent} !important;
                border-left: 0.28em solid ${menuFocusColor.accent};
            }

            .menu__item.focus .menu__ico,
            .menu__item.traverse .menu__ico,
            .menu__item.hover .menu__ico {
                color: ${menuFocusColor.accent} !important;
            }
        ` : `
            .menu__item.focus,
            .menu__item.traverse,
            .menu__item.hover {
                background-color: ${menuFocusColor.accent} !important;
                color: ${menuFocusColor.ink} !important;
                border-left: 0.28em solid ${menuFocusColor.accent};
            }

            .menu__item.focus .menu__ico,
            .menu__item.traverse .menu__ico,
            .menu__item.hover .menu__ico {
                color: ${menuFocusColor.ink} !important;
            }
        `) : '';
        var headerStyle = setting('header', 'clear');
        var headerActionsStyle = headerActions === 'chips' ? `
            .head__action {
                background-color: ${rgba(headerColor.accent, headerOpacity)} !important;
                border-radius: ${shape.control};
            }
        ` : headerActions === 'plain' ? `
            .head__action {
                background-color: transparent !important;
                border-radius: 0;
            }
        ` : '';
        var headerStyles = (headerStyle === 'solid' ? `
            .head {
                background-color: ${rgba(headerColor.accent, headerOpacity)} !important;
                border-bottom: 1px solid ${headerLineColor.accent};
            }
        ` : headerStyle === 'line' ? `
            .head {
                background-color: ${surface} !important;
                border-bottom: 1px solid ${headerLineColor.accent};
            }
        ` : `
            .head {
                background-color: transparent !important;
                border-bottom: 1px solid transparent;
            }
        `) + headerActionsStyle;
        var posterBackdropStyles = setting('poster_backdrop', false) ? '' : `
            .background__one,
            .background__two,
            .background__fade {
                display: none !important;
            }
        `;
        var cardInfoStyles = setting('card_info', true) ? '' : `
            .card__age,
            .card__vote {
                display: none !important;
            }
        `;
        var titleColorStyles = `
            .items-line__title {
                color: ${rowTitleColor};
            }

            .card__title,
            .card__title .original,
            .card__title .name {
                color: ${cardTitleColor};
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

            body.settings--open .selectbox__content {
                max-height: 75vh;
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
            }
        `;
        var settingsPreviewSwatches = [];
        var settingsPreviewSelectors = [];
        for (var colorSetting in colorSettingNames) {
            if (!Object.prototype.hasOwnProperty.call(colorSettingNames, colorSetting)) continue;
            var preview = optionPreviewColor(colorSetting,
                setting(colorSetting, colorSettingDefaults[colorSetting]));
            if (!preview) continue;
            var selector = 'body.settings--open .settings__content .settings-param[data-name="lcu_' +
                colorSetting + '"] .settings-param__value::before';
            settingsPreviewSwatches.push(
                selector + ' { background-color: ' + preview + '; }'
            );
            settingsPreviewSelectors.push(selector);
        }
        var settingsPreviewStyles = `
            ${settingsPreviewSwatches.join('\n')}

            ${settingsPreviewSelectors.join(',\n')} {
                content: '';
                display: inline-block;
                width: 1em;
                height: 1em;
                margin-right: 0.55em;
                border: 1px solid rgba(255, 255, 255, 0.58);
                border-radius: ${shape.control};
                vertical-align: middle;
                box-sizing: border-box;
            }

            .lcu-color-option-preview {
                display: inline-block;
                width: 0.9em;
                height: 0.9em;
                margin-right: 0.55em;
                border: 1px solid rgba(255, 255, 255, 0.58);
                border-radius: ${shape.control};
                vertical-align: middle;
                box-sizing: border-box;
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

            ${posterBackdropStyles}

            .head,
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

            .menu {
                background-color: ${menuSurface} !important;
                width: ${menuWidth};
                border-right: 1px solid ${menuBorder};
                box-shadow: ${menuShadow};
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
                color: ${headerTextColor};
                font-size: ${headerHeight};
            }

            .head__title {
                color: ${headerTextColor};
            }

            .head__action {
                color: ${headerTextColor};
            }

            .head__title,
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

            .menu__text,
            .menu__ico {
                color: ${menuTextColor};
            }

            .menu__ico {
                font-size: ${menuIconSize};
            }

            .menu__item {
                border-bottom: ${setting('menu_dividers', false) ? '1px solid ' + line : '0'};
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
                border: ${cornerWidth} solid ${cornerColor.accent};
                border-radius: ${shape.focus};
            }

            .card__title {
                color: ${cardTitleColor};
            }

            .card__quality {
                z-index: 3;
                padding: 0.35em 0.65em;
                border: 1px solid ${badgeColor.accent};
                border-radius: ${shape.control};
                background-color: ${badgeColor.accent} !important;
                color: ${badgeColor.ink} !important;
                font-size: 0.85em;
                font-weight: 700;
                box-shadow: 0 0.15em 0.6em rgba(0, 0, 0, 0.4);
            }

            .card__quality > div {
                color: ${badgeColor.ink} !important;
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
                border-color: ${focusColor.accent};
            }

            ${cardInfoStyles}
            ${titleColorStyles}
            ${settingsStyles}
            ${settingsPreviewStyles}
            ${focusStyles}
            ${menuStyles}
            ${headerStyles}
            ${playerStyles}
        `;
    }

    function render() {
        applyPosterQuality();
        applyCardQuality();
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
            lcu_surface_color: { en: 'Panel tint color', ru: 'Цвет панелей' },
            lcu_focus_color: { en: 'Focused control color', ru: 'Цвет выделения элементов' },
            lcu_row_title_color: { en: 'Section title color', ru: 'Цвет заголовков разделов' },
            lcu_card_title_color: { en: 'Movie title color', ru: 'Цвет названий фильмов' },
            lcu_badge_color: { en: 'Quality badge color', ru: 'Цвет значка качества' },
            lcu_divider_color: { en: 'Divider color', ru: 'Цвет разделителей' },
            lcu_card_info_hint: { en: 'Show or hide year and rating on cards.', ru: 'Показывать или скрывать год и рейтинг.' },
            lcu_surface_color_hint: { en: 'Tint translucent panels with any palette color.', ru: 'Окрасьте полупрозрачные панели в любой цвет палитры.' },
            lcu_focus_color_hint: { en: 'Choose an independent color for focused controls.', ru: 'Выберите отдельный цвет для выделенных элементов.' },
            lcu_row_title_color_hint: { en: 'Set the color of row and section headings.', ru: 'Настройте цвет заголовков строк и разделов.' },
            lcu_card_title_color_hint: { en: 'Set the color of movie titles on posters.', ru: 'Настройте цвет названий фильмов на постерах.' },
            lcu_badge_color_hint: { en: 'Set the background and text color of provider quality badges.', ru: 'Настройте цвет фона и текста значков качества источников.' },
            lcu_divider_color_hint: { en: 'Set the color used for interface borders and dividers.', ru: 'Настройте цвет границ и разделителей интерфейса.' },
            lcu_background: { en: 'Background theme', ru: 'Цветовая тема' },
            lcu_size: { en: 'Interface size', ru: 'Размер интерфейса' },
            lcu_menu: { en: 'Menu spacing', ru: 'Интервалы меню' },
            lcu_menu_background: { en: 'Main menu background', ru: 'Фон главного меню' },
            lcu_menu_color: { en: 'Main menu color', ru: 'Цвет главного меню' },
            lcu_menu_opacity: { en: 'Main menu color strength', ru: 'Насыщенность цвета меню' },
            lcu_menu_text_color: { en: 'Main menu text color', ru: 'Цвет текста меню' },
            lcu_menu_line: { en: 'Main menu border', ru: 'Граница главного меню' },
            lcu_menu_line_color: { en: 'Main menu border color', ru: 'Цвет границы меню' },
            lcu_menu_focus_color: { en: 'Main menu focus color', ru: 'Цвет выделения меню' },
            lcu_menu_width: { en: 'Main menu width', ru: 'Ширина главного меню' },
            lcu_menu_icon_size: { en: 'Main menu icon size', ru: 'Размер значков меню' },
            lcu_menu_shadow: { en: 'Main menu shadow', ru: 'Тень главного меню' },
            lcu_menu_dividers: { en: 'Main menu dividers', ru: 'Разделители пунктов меню' },
            lcu_header_color: { en: 'Top panel color', ru: 'Цвет верхней панели' },
            lcu_header_opacity: { en: 'Top panel color strength', ru: 'Насыщенность верхней панели' },
            lcu_header_text_color: { en: 'Top panel text color', ru: 'Цвет текста верхней панели' },
            lcu_header_line_color: { en: 'Top panel line color', ru: 'Цвет линии верхней панели' },
            lcu_header_height: { en: 'Top panel size', ru: 'Размер верхней панели' },
            lcu_header_actions: { en: 'Top panel buttons', ru: 'Кнопки верхней панели' },
            lcu_corner_color: { en: 'Poster focus-corner color', ru: 'Цвет углов выделения постера' },
            lcu_corner_width: { en: 'Poster focus-corner thickness', ru: 'Толщина углов выделения' },
            lcu_poster_quality: { en: 'Poster image quality', ru: 'Качество постеров' },
            lcu_show_source_quality: { en: 'Show plugin quality on movie posters', ru: 'Показывать качество источника на постерах' },
            lcu_poster_backdrop: { en: 'Poster-colored home background', ru: 'Фон из цветов постеров' },
            lcu_focus: { en: 'Accent focus highlight', ru: 'Цветовая подсветка фокуса' },
            lcu_background_hint: { en: 'Choose the dark background used across the app.', ru: 'Выберите темный фон для приложения.' },
            lcu_size_hint: { en: 'Increase text and controls for easier viewing.', ru: 'Увеличить текст и элементы управления.' },
            lcu_menu_hint: { en: 'Choose compact or more spacious menu items.', ru: 'Выберите плотность пунктов меню.' },
            lcu_menu_background_hint: { en: 'Choose how the main menu uses the selected colors.', ru: 'Выберите фон главного меню из заданных цветов.' },
            lcu_menu_background_surface: { en: 'Follow surface setting', ru: 'Как у остальных панелей' },
            lcu_menu_background_theme: { en: 'Use selected background theme', ru: 'Использовать выбранную цветовую тему' },
            lcu_menu_background_accent: { en: 'Use selected accent color', ru: 'Использовать цвет акцента' },
            lcu_menu_background_transparent: { en: 'Transparent', ru: 'Прозрачный' },
            lcu_menu_color_hint: { en: 'Choose an independent color for the main menu.', ru: 'Выберите отдельный цвет главного меню.' },
            lcu_menu_opacity_hint: { en: 'Adjust the opacity when the custom menu color is selected.', ru: 'Настройте прозрачность собственного цвета меню.' },
            lcu_menu_text_color_hint: { en: 'Set the main menu label color.', ru: 'Выберите цвет надписей главного меню.' },
            lcu_menu_line_hint: { en: 'Show a subtle or colored divider at the menu edge.', ru: 'Показывать тонкую или цветную границу меню.' },
            lcu_menu_line_color_hint: { en: 'Pick the main menu divider color.', ru: 'Выберите цвет границы меню.' },
            lcu_menu_focus_color_hint: { en: 'Set the focused menu item color independently.', ru: 'Настройте цвет выбранного пункта меню отдельно.' },
            lcu_menu_width_hint: { en: 'Choose a compact, standard, or wide menu.', ru: 'Выберите компактную, обычную или широкую ширину меню.' },
            lcu_menu_icon_size_hint: { en: 'Adjust the size of navigation icons.', ru: 'Настройте размер значков навигации.' },
            lcu_menu_shadow_hint: { en: 'Set the menu edge shadow.', ru: 'Настройте тень по краю меню.' },
            lcu_menu_dividers_hint: { en: 'Show separators between main menu items.', ru: 'Показывать линии между пунктами меню.' },
            lcu_header_color_hint: { en: 'Choose the top panel color independently.', ru: 'Выберите отдельный цвет верхней панели.' },
            lcu_header_opacity_hint: { en: 'Adjust the top panel color transparency.', ru: 'Настройте прозрачность цвета верхней панели.' },
            lcu_header_text_color_hint: { en: 'Choose the top panel text and icon color.', ru: 'Выберите цвет текста и значков верхней панели.' },
            lcu_header_line_color_hint: { en: 'Choose the top panel divider color.', ru: 'Выберите цвет разделительной линии верхней панели.' },
            lcu_header_height_hint: { en: 'Adjust the top panel scale.', ru: 'Настройте размер верхней панели.' },
            lcu_header_actions_hint: { en: 'Choose plain or colored top panel buttons.', ru: 'Выберите обычные или цветные кнопки верхней панели.' },
            lcu_corner_color_hint: { en: 'Choose the focused poster corner color, separate from the main accent.', ru: 'Выберите цвет углов постера отдельно от основного акцента.' },
            lcu_corner_width_hint: { en: 'Set the thickness of the focused poster outline.', ru: 'Настройте толщину рамки выбранного постера.' },
            lcu_poster_quality_hint: { en: 'Use Lampa maximum poster quality (w500). New posters use the setting; reload to refresh existing ones.', ru: 'Максимальное качество постеров Lampa (w500). Для обновления уже загруженных постеров перезапустите приложение.' },
            lcu_show_source_quality_hint: { en: 'Show quality labels supplied by your plugins on movie cards. A label appears only when a provider includes quality data for that movie.', ru: 'Показывать метки качества, переданные плагинами для фильма. Метка появится только если источник предоставляет данные о качестве.' },
            lcu_poster_backdrop_hint: { en: 'Enable the dynamic background made from the focused poster. Off keeps your chosen theme color.', ru: 'Включите динамический фон из выбранного постера. Если выключено, используется выбранная цветовая тема.' },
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
            lcu_graphite: { en: 'Graphite', ru: 'Графит' },
            lcu_navy: { en: 'Navy', ru: 'Темно-синий' },
            lcu_ocean: { en: 'Ocean', ru: 'Океан' },
            lcu_arctic: { en: 'Arctic', ru: 'Арктика' },
            lcu_forest: { en: 'Forest', ru: 'Лес' },
            lcu_jade: { en: 'Jade', ru: 'Нефрит' },
            lcu_olive: { en: 'Olive', ru: 'Олива' },
            lcu_bronze: { en: 'Bronze', ru: 'Бронза' },
            lcu_ember: { en: 'Ember', ru: 'Уголь' },
            lcu_ruby: { en: 'Ruby', ru: 'Рубин' },
            lcu_crimson: { en: 'Crimson', ru: 'Малиновый' },
            lcu_rosewood: { en: 'Rosewood', ru: 'Палисандр' },
            lcu_lavender: { en: 'Lavender', ru: 'Лаванда' },
            lcu_iris: { en: 'Iris', ru: 'Ирис' },
            lcu_cobalt: { en: 'Cobalt', ru: 'Кобальт' },
            lcu_royal: { en: 'Royal', ru: 'Королевский синий' },
            lcu_slate: { en: 'Slate', ru: 'Сланец' },
            lcu_storm: { en: 'Storm', ru: 'Шторм' },
            lcu_mocha: { en: 'Mocha', ru: 'Мокко' },
            lcu_obsidian: { en: 'Obsidian', ru: 'Обсидиан' },
            lcu_sapphire: { en: 'Sapphire', ru: 'Сапфир' },
            lcu_petrol: { en: 'Petrol', ru: 'Петрольный' },
            lcu_pine: { en: 'Pine', ru: 'Сосновый' },
            lcu_burgundy: { en: 'Burgundy', ru: 'Бордовый' },
            lcu_amethyst: { en: 'Amethyst', ru: 'Аметист' },
            lcu_copper: { en: 'Copper', ru: 'Медный' },
            lcu_charcoal: { en: 'Charcoal', ru: 'Угольный' },
            lcu_white: { en: 'White', ru: 'Белый' },
            lcu_dark: { en: 'Dark', ru: 'Темный' },
            lcu_selected_color: { en: 'Selected color', ru: 'Выбранный цвет' },
            lcu_theme_default: { en: 'Use background theme', ru: 'Цвет фоновой темы' },
            lcu_default: { en: 'Default', ru: 'По умолчанию' },
            lcu_auto_contrast: { en: 'Automatic contrast', ru: 'Автоматический контраст' },
            lcu_none: { en: 'None', ru: 'Нет' },
            lcu_small: { en: 'Small', ru: 'Маленький' },
            lcu_wide: { en: 'Wide', ru: 'Широкий' },
            lcu_subtle_line: { en: 'Subtle line', ru: 'Тонкая линия' },
            lcu_color_line: { en: 'Colored line', ru: 'Цветная линия' },
            lcu_opaque: { en: 'Opaque', ru: 'Непрозрачный' },
            lcu_strong: { en: 'Strong', ru: 'Насыщенный' },
            lcu_thin: { en: 'Thin', ru: 'Тонкая' },
            lcu_bold: { en: 'Thick', ru: 'Толстая' },
            lcu_chips: { en: 'Colored buttons', ru: 'Цветные кнопки' },
            lcu_plain: { en: 'Plain buttons', ru: 'Обычные кнопки' },
            lcu_high_quality: { en: 'Maximum (w500)', ru: 'Максимальное (w500)' },
            lcu_standard_quality: { en: 'Standard (w300)', ru: 'Стандартное (w300)' },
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

        installColorPickerPreviews();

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
                onChange: name === 'poster_quality' ? function () {
                    applyPosterQuality();
                    render();
                } : name === 'show_source_quality' ? function () {
                    applyCardQuality();
                    render();
                } : render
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
            plum: Lampa.Lang.translate('lcu_plum'),
            graphite: Lampa.Lang.translate('lcu_graphite'),
            navy: Lampa.Lang.translate('lcu_navy'),
            ocean: Lampa.Lang.translate('lcu_ocean'),
            arctic: Lampa.Lang.translate('lcu_arctic'),
            forest: Lampa.Lang.translate('lcu_forest'),
            jade: Lampa.Lang.translate('lcu_jade'),
            olive: Lampa.Lang.translate('lcu_olive'),
            bronze: Lampa.Lang.translate('lcu_bronze'),
            ember: Lampa.Lang.translate('lcu_ember'),
            ruby: Lampa.Lang.translate('lcu_ruby'),
            crimson: Lampa.Lang.translate('lcu_crimson'),
            rosewood: Lampa.Lang.translate('lcu_rosewood'),
            lavender: Lampa.Lang.translate('lcu_lavender'),
            iris: Lampa.Lang.translate('lcu_iris'),
            cobalt: Lampa.Lang.translate('lcu_cobalt'),
            royal: Lampa.Lang.translate('lcu_royal'),
            slate: Lampa.Lang.translate('lcu_slate'),
            storm: Lampa.Lang.translate('lcu_storm'),
            mocha: Lampa.Lang.translate('lcu_mocha'),
            obsidian: Lampa.Lang.translate('lcu_obsidian'),
            sapphire: Lampa.Lang.translate('lcu_sapphire'),
            petrol: Lampa.Lang.translate('lcu_petrol'),
            pine: Lampa.Lang.translate('lcu_pine'),
            burgundy: Lampa.Lang.translate('lcu_burgundy'),
            amethyst: Lampa.Lang.translate('lcu_amethyst'),
            copper: Lampa.Lang.translate('lcu_copper'),
            charcoal: Lampa.Lang.translate('lcu_charcoal')
        });
        addParam('menu_background', 'select', 'surface', 'menu_background', {
            surface: Lampa.Lang.translate('lcu_menu_background_surface'),
            theme: Lampa.Lang.translate('lcu_menu_background_theme'),
            accent: Lampa.Lang.translate('lcu_menu_background_accent'),
            custom: Lampa.Lang.translate('lcu_selected_color'),
            transparent: Lampa.Lang.translate('lcu_menu_background_transparent')
        });
        addParam('menu_color', 'select', 'blue', 'menu_color', colorOptions());
        addParam('menu_opacity', 'select', 'opaque', 'menu_opacity', {
            subtle: Lampa.Lang.translate('lcu_subtle'),
            strong: Lampa.Lang.translate('lcu_strong'),
            opaque: Lampa.Lang.translate('lcu_opaque')
        });
        addParam('menu_text_color', 'select', 'auto', 'menu_text_color', textColorOptions());
        addParam('menu_line', 'select', 'subtle', 'menu_line', {
            none: Lampa.Lang.translate('lcu_none'),
            subtle: Lampa.Lang.translate('lcu_subtle_line'),
            accent: Lampa.Lang.translate('lcu_color_line')
        });
        addParam('menu_line_color', 'select', 'cyan', 'menu_line_color', colorOptions());
        addParam('menu_focus_color', 'select', 'mint', 'menu_focus_color', colorOptions());
        addParam('menu_width', 'select', 'standard', 'menu_width', {
            compact: Lampa.Lang.translate('lcu_compact'),
            standard: Lampa.Lang.translate('lcu_normal'),
            wide: Lampa.Lang.translate('lcu_wide')
        });
        addParam('menu_icon_size', 'select', 'standard', 'menu_icon_size', {
            small: Lampa.Lang.translate('lcu_small'),
            standard: Lampa.Lang.translate('lcu_normal'),
            large: Lampa.Lang.translate('lcu_large')
        });
        addParam('menu_shadow', 'select', 'soft', 'menu_shadow', {
            none: Lampa.Lang.translate('lcu_none'),
            soft: Lampa.Lang.translate('lcu_subtle'),
            strong: Lampa.Lang.translate('lcu_strong')
        });
        addParam('menu_dividers', 'trigger', false, 'menu_dividers');
        addParam('header_color', 'select', 'blue', 'header_color', colorOptions());
        addParam('header_opacity', 'select', 'opaque', 'header_opacity', {
            subtle: Lampa.Lang.translate('lcu_subtle'),
            strong: Lampa.Lang.translate('lcu_strong'),
            opaque: Lampa.Lang.translate('lcu_opaque')
        });
        addParam('header_text_color', 'select', 'auto', 'header_text_color', textColorOptions());
        addParam('header_line_color', 'select', 'cyan', 'header_line_color', colorOptions());
        addParam('header_height', 'select', 'standard', 'header_height', {
            compact: Lampa.Lang.translate('lcu_compact'),
            standard: Lampa.Lang.translate('lcu_normal'),
            tall: Lampa.Lang.translate('lcu_large')
        });
        addParam('header_actions', 'select', 'subtle', 'header_actions', {
            subtle: Lampa.Lang.translate('lcu_subtle'),
            chips: Lampa.Lang.translate('lcu_chips'),
            plain: Lampa.Lang.translate('lcu_plain')
        });
        addParam('corner_color', 'select', 'mint', 'corner_color', colorOptions());
        addParam('corner_width', 'select', 'standard', 'corner_width', {
            thin: Lampa.Lang.translate('lcu_thin'),
            standard: Lampa.Lang.translate('lcu_normal'),
            bold: Lampa.Lang.translate('lcu_bold')
        });
        addParam('poster_quality', 'select', 'high', 'poster_quality', {
            high: Lampa.Lang.translate('lcu_high_quality'),
            standard: Lampa.Lang.translate('lcu_standard_quality')
        });
        addParam('show_source_quality', 'trigger', true, 'show_source_quality');
        addParam('poster_backdrop', 'trigger', false, 'poster_backdrop');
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
        addParam('row_title_color', 'select', 'default', 'row_title_color',
            colorOptionsWith('default', 'lcu_default'));
        addParam('card_title_color', 'select', 'default', 'card_title_color',
            colorOptionsWith('default', 'lcu_default'));
        addParam('badge_color', 'select', 'accent', 'badge_color',
            colorOptionsWith('accent', 'lcu_selected_color'));
        addParam('divider_color', 'select', 'default', 'divider_color',
            colorOptionsWith('default', 'lcu_default'));
        addParam('surface', 'select', 'clear', 'surface', {
            clear: Lampa.Lang.translate('lcu_clear'),
            subtle: Lampa.Lang.translate('lcu_subtle'),
            solid: Lampa.Lang.translate('lcu_solid')
        });
        addParam('surface_color', 'select', 'theme', 'surface_color',
            colorOptionsWith('theme', 'lcu_theme_default'));
        addParam('shape', 'select', 'soft', 'shape', {
            square: Lampa.Lang.translate('lcu_square'),
            soft: Lampa.Lang.translate('lcu_soft'),
            round: Lampa.Lang.translate('lcu_round')
        });
        addParam('focus', 'trigger', true, 'focus');
        addParam('focus_color', 'select', 'accent', 'focus_color',
            colorOptionsWith('accent', 'lcu_selected_color'));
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